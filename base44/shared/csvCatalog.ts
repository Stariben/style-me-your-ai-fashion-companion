import { sha256 } from './brand.ts';

// Accepted column names (accents and case are ignored)
const COLUMNS: Record<string, string[]> = {
  external_id: ['id', 'reference', 'sku'],
  title: ['titre', 'title', 'nom', 'name'],
  image: ['image', 'image_url', 'photo'],
  price: ['prix', 'price'],
  currency: ['devise', 'currency'],
  url: ['lien', 'url', 'product_url', 'link'],
  available: ['disponible', 'available', 'stock'],
};

const norm = (s: string) => s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function parseRows(source: string): string[][] {
  const csv = source.replace(/^\uFEFF/, '');
  const header = csv.split('\n', 1)[0];
  const sep = [';', '\t', ','].find((s) => header.includes(s)) || ',';
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (csv[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !cell) quoted = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim()));
}

export async function parseCsvCatalog(csv: string) {
  const [header = [], ...lines] = parseRows(csv);
  const index = Object.fromEntries(
    Object.entries(COLUMNS).map(([field, names]) => [field, header.findIndex((h) => names.includes(norm(h)))]),
  );
  if (index.title < 0 || index.image < 0) throw new Error('Le fichier doit avoir au moins les colonnes « titre » et « image »');
  if (lines.length > 2000) throw new Error('2000 articles maximum par fichier');

  let currency = '';
  const items = await Promise.all(lines.map(async (line) => {
    const get = (field: string) => (line[index[field]] || '').trim();
    currency ||= get('currency').slice(0, 3).toUpperCase();
    return {
      external_id: get('external_id').slice(0, 100) || (await sha256(get('title') + get('image'))).slice(0, 16),
      title: get('title'),
      images: [get('image')],
      price: parseFloat(get('price').replace(/[^\d.,]/g, '').replace(',', '.')) || 0,
      currency: get('currency').slice(0, 3).toUpperCase(),
      product_url: get('url'),
      available: !['non', 'no', '0', 'false'].includes(norm(get('available'))),
    };
  }));
  return { currency, items };
}