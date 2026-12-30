import { storeGet } from './safeFetch.ts';

// WooCommerce REST API, read-only consumer key and secret.
export async function fetchWooProducts(siteUrl: string, key: string, secret: string) {
  const headers = { Authorization: `Basic ${btoa(`${key}:${secret}`)}` };
  const api = `${siteUrl}/wp-json/wc/v3`;
  const products: any[] = [];
  let pages = 1;
  for (let page = 1; page <= pages && page <= 20; page++) {
    const r = await storeGet(`${api}/products?status=publish&per_page=100&page=${page}`, headers);
    if (!Array.isArray(r.data)) throw new Error('Réponse WooCommerce inattendue');
    products.push(...r.data);
    pages = Number(r.headers.get('x-wp-totalpages')) || 1;
  }
  const currency = await storeGet(`${api}/data/currencies/current`, headers).then((r) => String(r.data.code || '')).catch(() => '');
  return {
    currency,
    items: products.map((p) => ({
      external_id: String(p.id),
      title: p.name,
      images: (p.images || []).map((i: any) => i.src),
      price: parseFloat(p.price) || 0,
      product_url: p.permalink,
      available: p.stock_status !== 'outofstock',
    })),
  };
}