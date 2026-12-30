import { decryptToken } from './tokenCrypto.ts';
import { fetchShopifyProducts } from './shopify.ts';
import { fetchWooProducts } from './woocommerce.ts';
import { fetchPrestaProducts } from './prestashop.ts';
import { publicHttpsUrl } from './safeFetch.ts';

// Reads the catalog of a connected shop. shop_token holds the encrypted secret or key.
export async function fetchCatalog(brand: any) {
  const secret = await decryptToken(brand.shop_token);
  if (brand.platform === 'woocommerce') return fetchWooProducts(brand.store_url, brand.shop_client_id, secret);
  if (brand.platform === 'prestashop') return fetchPrestaProducts(brand.store_url, secret);
  return fetchShopifyProducts(brand.shop_domain, brand.store_url, brand.shop_client_id, secret);
}

// Replaces the brand's catalog with the given items. Articles without an https photo are left out.
export async function replaceCatalog(db: any, brand: any, catalog: { currency: string; items: any[] }) {
  const currency = catalog.currency || brand.currency || '';
  const byId = new Map<string, any>();
  for (const item of catalog.items) {
    const images = item.images.filter((i: string) => publicHttpsUrl(i)).slice(0, 5);
    const title = String(item.title || '').slice(0, 200);
    if (!images.length || !title) continue;
    byId.set(item.external_id, {
      brand_id: brand.id,
      external_id: item.external_id,
      title,
      image_url: images[0],
      images,
      price: item.price,
      currency: item.currency || currency,
      // Shown as a link to visitors: web addresses only
      product_url: /^https?:\/\//i.test(item.product_url || '') ? item.product_url : '',
      available: item.available,
      variants_json: JSON.stringify(item.variants || []).slice(0, 20000),
    });
  }
  const rows = [...byId.values()];

  const old = await db.BrandProduct.filter({ brand_id: brand.id }, { limit: 5000 });
  const oldIds = old.items.map((o: any) => o.id);
  for (let i = 0; i < rows.length; i += 100) await db.BrandProduct.bulkCreate(rows.slice(i, i + 100));
  for (let i = 0; i < oldIds.length; i += 200) await db.BrandProduct.deleteMany({ id: { $in: oldIds.slice(i, i + 200) } });

  return await db.Brand.update(brand.id, {
    currency,
    sync_status: rows.length ? 'ok' : 'empty',
    sync_error: '',
    product_count: rows.length,
    last_synced_at: new Date().toISOString(),
  });
}

export async function syncCatalog(db: any, brand: any) {
  await db.Brand.update(brand.id, { sync_status: 'syncing', sync_error: '' });
  try {
    return await replaceCatalog(db, brand, await fetchCatalog(brand));
  } catch (e) {
    console.error('syncCatalog failed:', e.message);
    return await db.Brand.update(brand.id, { sync_status: 'error', sync_error: String(e.message).slice(0, 300) });
  }
}