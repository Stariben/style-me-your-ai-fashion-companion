import { decryptToken } from './tokenCrypto.ts';

// Client credentials grant: Shopify returns an Admin API token valid 24 hours, so one is requested per sync.
// shopDomain must already match SHOP_RE.
export async function requestShopToken(shopDomain: string, clientId: string, clientSecret: string): Promise<string> {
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

// shop_token holds the encrypted client secret; brands connected before have no client ID and hold a permanent token.
export async function getShopToken(brand: any): Promise<string> {
  const secret = await decryptToken(brand.shop_token);
  return brand.shop_client_id ? requestShopToken(brand.shop_domain, brand.shop_client_id, secret) : secret;
}