import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const MAX_PER_HOUR = 5;
const WINDOW_MS = 60 * 60 * 1000;

// Échappe les caractères dangereux pour l'email tout en gardant les apostrophes/accents
function sanitize(str, maxLen) {
  return String(str || '')
    .replace(/[\r\n]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { subject, message, type } = await req.json();

    // 1. Validation des entrées
    if (type !== 'contact') {
      return Response.json({ error: 'Invalid type' }, { status: 400 });
    }
    if (!subject || typeof subject !== 'string' || subject.trim().length === 0 || subject.length > 200) {
      return Response.json({ error: 'Sujet invalide (1-200 caractères requis)' }, { status: 400 });
    }
    if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
      return Response.json({ error: 'Message invalide (1-2000 caractères requis)' }, { status: 400 });
    }

    // 2. Rate limit persistant : claim-then-verify
    const since = new Date(Date.now() - WINDOW_MS).toISOString();
    const claim = await base44.asServiceRole.entities.ContactRateLimit.create({
      user_email: user.email,
      request_type: type,
      timestamp: new Date().toISOString(),
    });
    const recent = await base44.asServiceRole.entities.ContactRateLimit.filter({
      user_email: user.email,
      request_type: type,
    });
    const ordered = recent
      .filter((r) => r.timestamp >= since)
      .sort((a, b) => String(a.created_date).localeCompare(String(b.created_date)) || String(a.id).localeCompare(String(b.id)));
    const rank = ordered.findIndex((r) => r.id === claim.id);

    if (rank < 0 || rank >= MAX_PER_HOUR) {
      await base44.asServiceRole.entities.ContactRateLimit.delete(claim.id).catch(() => {});
      return Response.json(
        { error: 'Trop de requêtes. Réessayez dans 60 minute(s).', retryAfter: WINDOW_MS / 1000 },
        { status: 429, headers: { 'Retry-After': String(WINDOW_MS / 1000) } }
      );
    }

    const safeName = sanitize(user.full_name || 'N/A', 100);
    const safeEmail = sanitize(user.email || '', 200);
    const safeSubject = sanitize(subject, 200);
    const safeMessage = sanitize(message, 2000);

    // 3. Confirmation à l'utilisateur
    await base44.asServiceRole.integrations.Core.SendEmail({
      to: user.email,
      subject: `[StyleMe] Votre message a bien été reçu`,
      body: `Bonjour ${safeName},\n\nNous avons bien reçu votre message concernant : "${safeSubject}".\n\nNous vous répondrons dans les plus brefs délais.\n\nL'équipe StyleMe`,
      from_name: 'StyleMe',
    });

    // 4. Notification des admins
    const admins = await base44.asServiceRole.entities.User.filter({ role: 'admin' });
    await Promise.all(
      admins
        .filter((a) => a.email !== user.email)
        .map((admin) =>
          base44.asServiceRole.integrations.Core.SendEmail({
            to: admin.email,
            subject: `[StyleMe Contact] ${safeSubject}`,
            body: `Message de ${safeName} (${safeEmail}):\n\n${safeMessage}`,
            from_name: 'StyleMe',
          })
        )
    );

    return Response.json({ success: true });
  } catch (error) {
    console.error('sendContactEmail error:', error);
    return Response.json({ error: 'Une erreur est survenue' }, { status: 500 });
  }
});