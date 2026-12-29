// AES-GCM encryption of shop tokens at rest, keyed by the BRAND_TOKEN_KEY secret.
const PREFIX = 'enc:';
const toB64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function getKey() {
  const secret = Deno.env.get('BRAND_TOKEN_KEY');
  if (!secret) throw new Error('BRAND_TOKEN_KEY manquant');
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function encryptToken(token: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await getKey(), new TextEncoder().encode(token));
  return `${PREFIX}${toB64(iv)}:${toB64(new Uint8Array(data))}`;
}

export async function decryptToken(stored: string): Promise<string> {
  // Tokens saved before encryption are still plain text
  if (!stored.startsWith(PREFIX)) return stored;
  const [iv, data] = stored.slice(PREFIX.length).split(':').map(fromB64);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await getKey(), data);
  return new TextDecoder().decode(plain);
}