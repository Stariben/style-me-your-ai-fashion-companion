const API_VERSION = '2024-10';

// Client credentials grant: Shopify returns an Admin API token valid 24 hours, so one is requested per sync.
// shopDomain must already match SHOP_RE.
async function requestShopToken(shopDomain: string, clientId: string, clientSecret: string): Promise<string> {
  const r = await fetch(`https://${shopDomain}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret }),
    signal: AbortSignal.timeout(20000),
  });
  const token = r.ok ? (await r.json().catch(() => ({}))).access_token : null;
  if (!token) {
    throw new Error(`Shopify a refusé la connexion (${r.status}). Vérifiez le domaine, le Client ID et le secret, et que l'application est installée sur cette boutique, dans la même organisation Shopify.`);
  }
  return token;
}

async function shopifyGet(url: string, token: string) {
  const r = await fetch(url, { headers: { 'X-Shopify-Access-Token': token }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Shopify a répondu ${r.status}. Vérifiez que l'application Shopify a le droit read_products.`);
  return r;
}

// Brands connected before the client ID existed hold a permanent Admin API token instead of a secret.
export async function fetchShopifyProducts(shopDomain: string, storeUrl: string, clientId: string, secret: string) {
  const token = clientId ? await requestShopToken(shopDomain, clientId, secret) : secret;
  const base = `https://${shopDomain}`;
  const api = `${base}/admin/api/${API_VERSION}`;
  const currency = String((await (await shopifyGet(`${api}/shop.json`, token)).json()).shop?.currency || '');

  const products: any[] = [];
  let url: string | null = `${api}/products.json?limit=250&status=active`;
  while (url && products.length < 2000) {
    const r = await shopifyGet(url, token);
    products.push(...((await r.json()).products || []));
    const m = (r.headers.get('link') || '').match(/<([^>]+)>;\s*rel="next"/);
    url = m && m[1].startsWith(base + '/') ? m[1] : null;
  }
  return {
    currency,
    items: products.map((p) => {
      const variants = (p.variants || []).map((v: any) => ({ id: String(v.id), title: v.title, price: v.price, sku: v.sku || '' }));
      const prices = variants.map((v: any) => parseFloat(v.price)).filter((n: number) => !isNaN(n));
      return {
        external_id: String(p.id),
        title: p.title,
        images: (p.images || []).map((i: any) => i.src),
        price: prices.length ? Math.min(...prices) : 0,
        product_url: `${storeUrl || base}/products/${p.handle}`,
        available: p.status === 'active',
        variants,
      };
    }),
  };
}