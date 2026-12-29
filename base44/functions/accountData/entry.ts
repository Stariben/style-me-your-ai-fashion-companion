import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';
import { rememberFreeUsage } from '../../shared/credits.ts';

const asList = (r) => (Array.isArray(r) ? r : r?.items ?? []);

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    const { action } = await req.json();
    const db = base44.asServiceRole.entities;

    const byUser = async (entity) => asList(await db[entity].filter({ user_id: user.id }, '-created_date', 1000));
    const history = async () => {
      const a = await byUser('AnalysisHistory');
      const b = asList(await db.AnalysisHistory.filter({ created_by_id: user.id }, '-created_date', 1000));
      const map = new Map([...a, ...b].map((r) => [r.id, r]));
      return [...map.values()];
    };

    if (action === 'export') {
      const [analyses, credits, styleProfiles, files, consents, waivers] = await Promise.all([
        history(), byUser('UserCredits'), byUser('StyleProfile'), byUser('UserFile'),
        byUser('TermsConsent'), byUser('WithdrawalWaiver'),
      ]);
      return Response.json({
        exported_at: new Date().toISOString(),
        account: { id: user.id, email: user.email, full_name: user.full_name, saved_person_photo: user.saved_person_photo },
        analyses: analyses.map(({ id, created_date, person_image, outfit_image, generated_image, match_score, verdict, result_json, is_favorite, occasion }) =>
          ({ id, created_date, person_image, outfit_image, generated_image, match_score, verdict, result_json, is_favorite, occasion })),
        credits: credits.map(({ analysis_credits, free_analyses_used }) => ({ analysis_credits, free_analyses_used })),
        style_profiles: styleProfiles.map(({ profile_json, generated_at }) => ({ profile_json, generated_at })),
        uploaded_files: files.map((f) => f.file_uri),
        terms_consents: consents.map(({ accepted_at, terms_version }) => ({ accepted_at, terms_version })),
        withdrawal_waivers: waivers.map(({ pack_id, session_id, accepted_at, text_lang }) => ({ pack_id, session_id, accepted_at, text_lang })),
      });
    }

    if (action === 'delete') {
      // Withdrawal-waiver proofs are kept for the legal retention period.
      const [analyses, credits, styleProfiles, files, consents] = await Promise.all([
        history(), byUser('UserCredits'), byUser('StyleProfile'), byUser('UserFile'), byUser('TermsConsent'),
      ]);
      await rememberFreeUsage(db, user.email, Math.max(0, ...credits.map((c) => c.free_analyses_used || 0)));
      const brands = asList(await db.Brand.filter({ owner_id: user.id }, '-created_date', 20));
      for (const b of brands) {
        await db.BrandProduct.deleteMany({ brand_id: b.id });
        await db.TryOnJob.deleteMany({ brand_id: b.id });
        await db.Brand.delete(b.id);
      }
      const groups = [['AnalysisHistory', analyses], ['UserCredits', credits], ['StyleProfile', styleProfiles], ['UserFile', files], ['TermsConsent', consents]];
      for (const [entity, rows] of groups) {
        for (const r of rows) await db[entity].delete(r.id);
      }
      // Cleared first in case the user record itself cannot be deleted.
      if (user.saved_person_photo) await db.User.update(user.id, { saved_person_photo: '' });
      let userDeleted = true;
      try { await db.User.delete(user.id); } catch (e) { console.error('User delete failed:', e); userDeleted = false; }
      return Response.json({ deleted: true, userDeleted });
    }

    return Response.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('accountData error:', error);
    return Response.json({ error: 'Une erreur est survenue' }, { status: 500 });
  }
});