const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const REVOKED = { approval_status: 'pending', api_key_hash: '', api_key_prefix: '', key_created_at: '', widget_key: '' };

const normalize = (email: unknown) => String(email || '').trim().toLowerCase();

export async function isInvited(db: any, user: any) {
  if (user.role === 'admin') return true;
  const r = await db.BrandInvite.filter({ email: normalize(user.email) }, { limit: 1 });
  return r.items.length > 0;
}

export async function listInvites(db: any) {
  const r = await db.BrandInvite.filter({}, { sort: '-created_date', limit: 100 });
  return r.items.map((i: any) => ({ id: i.id, email: i.email }));
}

export async function addInvite(base44: any, rawEmail: unknown) {
  const db = base44.asServiceRole.entities;
  const email = normalize(rawEmail);
  if (email.length > 200 || !EMAIL_RE.test(email)) return Response.json({ error: 'Adresse email invalide' }, { status: 400 });
  const existing = await db.BrandInvite.filter({ email }, { limit: 1 });
  if (!existing.items.length) await db.BrandInvite.create({ email });
  // The invitation stays valid even if the email cannot be delivered
  let emailSent = false;
  try {
    const res = await base44.asServiceRole.integrations.Core.SendEmail({
      to: email,
      subject: '[StyleMe] Invitation à l’Espace marques',
      body: `Vous êtes invité à rejoindre l'Espace marques StyleMe.\n\nConnectez-vous ou créez un compte avec cette adresse (${email}), puis ouvrez : https://styleia.app/brand\n\nL'équipe StyleMe`,
      from_name: 'StyleMe',
      category: 'transactional',
    });
    emailSent = res?.success !== false;
  } catch (e) {
    console.error('brand invite email failed:', e.message);
  }
  return Response.json({ ok: true, emailSent });
}

// Removing an invitation also cuts the brand's API key and website widget
export async function removeInvite(db: any, inviteId: unknown) {
  const invite = typeof inviteId === 'string' ? await db.BrandInvite.get(inviteId).catch(() => null) : null;
  if (!invite) return Response.json({ error: 'Invitation introuvable' }, { status: 404 });
  const users = await db.User.filter({ email: invite.email });
  const user = users[0];
  if (user && user.role !== 'admin') {
    const brands = await db.Brand.filter({ owner_id: user.id }, { limit: 10 });
    for (const b of brands.items) await db.Brand.update(b.id, REVOKED);
  }
  await db.BrandInvite.delete(invite.id);
  return Response.json({ ok: true });
}