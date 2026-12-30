import { storeGet } from './safeFetch.ts';

const PAGE = 100;
// Multilingual fields come as [{ id, value }] when the shop has several languages
const text = (v: any) => String(Array.isArray(v) ? v[0]?.value ?? '' : v ?? '');

// PrestaShop webservice: the key is the Basic auth user name, with an empty password.
export async function fetchPrestaProducts(siteUrl: string, key: string) {
  const headers = { Authorization: `Basic ${btoa(`${key}:`)}` };
  const products: any[] = [];
  for (let offset = 0; offset < 2000; offset += PAGE) {
    const query = new URLSearchParams({
      output_format: 'JSON', display: 'full', 'filter[active]': '1', limit: `${offset},${PAGE}`,
      'price[price_ttc][use_tax]': '1', // the plain "price" field excludes taxes
    });
    const { data } = await storeGet(`${siteUrl}/api/products?${query}`, headers);
    const batch = data.products || [];
    products.push(...batch);
    if (batch.length < PAGE) break;
  }
  return {
    currency: '',
    items: products.map((p) => {
      // Original images are public under /img/p/<one folder per digit of the image ID>/
      const image = String(p.id_default_image || '').replace(/\D/g, '');
      return {
        external_id: String(p.id),
        title: text(p.name),
        images: image && image !== '0' ? [`${siteUrl}/img/p/${image.split('').join('/')}/${image}.jpg`] : [],
        price: Math.round((parseFloat(p.price_ttc ?? p.price) || 0) * 100) / 100,
        product_url: `${siteUrl}/index.php?controller=product&id_product=${encodeURIComponent(p.id)}`,
        available: true,
      };
    }),
  };
}