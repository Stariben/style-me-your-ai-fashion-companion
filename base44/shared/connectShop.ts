import { SHOP_RE } from './brand.ts';
import { encryptToken } from './tokenCrypto.ts';
import { publicHttpsUrl } from './safeFetch.ts';
import { fetchCatalog, replaceCatalog } from './catalog.ts';
import { parseCsvCatalog } from './csvCatalog.ts';

const fail = (message: string) => { throw new Error(message); };
const credential = (value: unknown, label: string) => {
  const v = String(value || '').trim();
  return v.length < 10 || v.length > 200 ? fail(`${label} invalide`) : v;
};

// Validates the form of each platform and returns the fields to store on the brand
async function connectionFields(body: any) {
  const platform = ['woocommerce', 'prestashop'].includes(body.platform) ? body.platform : 'shopify';
  const site = String(body.storeUrl || '').trim();
  const url = site ? publicHttpsUrl(site) : null;
  if (site && !url) fail('Adresse publique invalide (ex : https://www.mamarque.com)');
  const storeUrl = url ? (url.origin + url.pathname).replace(/\/+$/, '') : '';

  if (platform === 'shopify') {
    const domain = String(body.shopDomain || '').trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0];
    if (!SHOP_RE.test(domain)) fail('Domaine invalide (format : maboutique.myshopify.com)');
    return {
      platform, shop_domain: domain, store_url: storeUrl,
      shop_client_id: credential(body.clientId, 'Client ID'),
      shop_token: await encryptToken(credential(body.clientSecret, 'Secret client')),
    };
  }
  if (!url) fail("L'adresse de la boutique est requise");
  const woo = platform === 'woocommerce';
  const currency = String(body.currency || '').trim().toUpperCase();
  return {
    platform, shop_domain: url!.hostname, store_url: storeUrl,
    shop_client_id: woo ? credential(body.clientId, 'Clé client') : '',
    shop_token: await encryptToken(woo ? credential(body.clientSecret, 'Code secret client') : credential(body.apiKey, 'Clé webservice')),
    ...(!woo && /^[A-Z]{3}$/.test(currency) ? { currency } : {}),
  };
}

// Nothing is saved unless the shop answers. Errors carry a message meant for the brand.
export async function connectShop(db: any, brand: any, body: any) {
  const fields = await connectionFields(body);
  const catalog = await fetchCatalog({ ...brand, ...fields });
  return replaceCatalog(db, await db.Brand.update(brand.id, fields), catalog);
}

export async function importCsv(db: any, brand: any, csv: unknown) {
  const source = String(csv || '');
  if (!source || source.length > 1_000_000) fail('Fichier vide ou trop volumineux (1 Mo maximum)');
  const catalog = await parseCsvCatalog(source);
  if (!catalog.items.some((i) => i.title && publicHttpsUrl(i.images[0]))) {
    fail('Aucun article valide : chaque ligne doit avoir un titre et une image en https://');
  }
  const updated = await db.Brand.update(brand.id, {
    platform: 'csv', shop_domain: '', store_url: '', shop_client_id: '', shop_token: '', currency: catalog.currency,
  });
  return replaceCatalog(db, updated, catalog);
}