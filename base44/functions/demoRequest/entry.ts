import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Public form (no sign-in): inputs are bounded and daily ceilings limit spam.
const DAILY_TOTAL = 50;
const DAILY_PER_EMAIL = 3;

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    // Honeypot: real visitors never see this field
    if (body.company_fax) return Response.json({ ok: true });

    const data = {
      brand_name: clean(body.brand_name, 80),
      contact_name: clean(body.contact_name, 80),
      email: clean(body.email, 200).toLowerCase(),
      website: clean(body.website, 200),
      platform: ['woocommerce', 'prestashop', 'other'].includes(body.platform) ? body.platform : 'shopify',
      message: clean(body.message, 1000),
    };
    if (!data.brand_name || !data.contact_name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return Response.json({ error: 'Indiquez votre marque, votre nom et un email valide.' }, { status: 400 });
    }

    const db = base44.asServiceRole.entities;
    const since = { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() };
    // Claim-then-verify so simultaneous submissions cannot slip past the ceilings
    const record = await db.DemoRequest.create(data);
    const [total, mine] = await Promise.all([
      db.DemoRequest.count({ created_date: since }),
      db.DemoRequest.count({ email: data.email, created_date: since }),
    ]);
    if (total > DAILY_TOTAL || mine > DAILY_PER_EMAIL) {
      await db.DemoRequest.delete(record.id);
      return Response.json({ error: 'Trop de demandes aujourd’hui. Réessayez demain.' }, { status: 429 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error('demoRequest error:', error);
    return Response.json({ error: 'Une erreur est survenue' }, { status: error.status === 429 ? 429 : 500 });
  }
}