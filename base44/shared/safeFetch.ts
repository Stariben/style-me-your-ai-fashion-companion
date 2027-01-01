// Requests to store addresses typed by a brand: public https hosts only, no redirects, bounded size.
const MAX_BYTES = 10_000_000;
// Private, loopback, link-local, shared, benchmark, multicast and reserved ranges
const PRIVATE_V4 = /^(0|10|127|22[4-9]|2[345]\d)\.|^169\.254\.|^192\.(0\.0|168)\.|^198\.1[89]\.|^172\.(1[6-9]|2\d|3[01])\.|^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./;
// IPv6: only global unicast (2000::/3) is public, minus the Teredo, 6to4 and documentation ranges.
// This leaves out loopback, link-local, unique local and IPv4-mapped addresses.
const isPublicV6 = (ip: string) => /^[23][0-9a-f]{3}:/i.test(ip) && !/^(2002:|2001:(0{0,4}:|0?db8:))/i.test(ip);

export function publicHttpsUrl(value: unknown): URL | null {
  try {
    const url = new URL(String(value || '').trim());
    const host = url.hostname;
    // The alphabetic top-level domain also rules out IP addresses
    const ok = url.protocol === 'https:' && !url.port && !url.username && !url.password
      && /^([a-z0-9_-]+\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(host)
      && !/\.(local|localhost|internal|lan|home\.arpa)$/.test(host);
    return ok ? url : null;
  } catch {
    return null;
  }
}

// Every address of the host must be public; a lookup that fails refuses the request.
// A DNS answer changing before fetch() is covered by the runtime (Cloudflare Workers),
// whose fetch cannot connect to private addresses and offers no way to pin an IP.
async function assertPublicDns(host: string) {
  const resolve = (type: 'A' | 'AAAA'): Promise<string[]> => (Deno as any).resolveDns(host, type).catch((e: any) => {
    if (e.code === 'ENOTFOUND' || e.code === 'ENODATA') return [];
    throw new Error('Boutique injoignable. Vérifiez son adresse.');
  });
  const [v4, v6] = await Promise.all([resolve('A'), resolve('AAAA')]);
  if (!v4.length && !v6.length) throw new Error('Boutique injoignable. Vérifiez son adresse.');
  if (v4.some((ip) => PRIVATE_V4.test(ip)) || !v6.every(isPublicV6)) throw new Error('Adresse de boutique non autorisée');
}

export async function storeGet(address: string, headers: Record<string, string>) {
  const url = publicHttpsUrl(address);
  if (!url) throw new Error('Adresse de boutique invalide (https obligatoire)');
  await assertPublicDns(url.hostname);
  const res = await fetch(url, { headers: { Accept: 'application/json', ...headers }, redirect: 'manual', signal: AbortSignal.timeout(20000) })
    .catch(() => { throw new Error('Boutique injoignable. Vérifiez son adresse.'); });
  if (res.status >= 300 && res.status < 400) {
    throw new Error("La boutique redirige vers une autre adresse. Saisissez l'adresse finale (avec ou sans « www »).");
  }
  if (!res.ok) throw new Error(`La boutique a répondu ${res.status}. Vérifiez l'adresse, la clé et ses droits de lecture.`);

  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of res.body as any) {
    size += chunk.length;
    if (size > MAX_BYTES) throw new Error('Réponse de la boutique trop volumineuse');
    chunks.push(chunk);
  }
  try {
    return { data: JSON.parse(await new Blob(chunks).text()), headers: res.headers };
  } catch {
    throw new Error("La boutique n'a pas renvoyé de données lisibles. Vérifiez que son API est activée.");
  }
}