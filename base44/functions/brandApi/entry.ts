import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { sha256 } from '../../shared/brand.ts';
import { productOut, runTryOn } from '../../shared/tryon.ts';

const TRYON_ERRORS: Record<string, string> = {
  not_found: 'Article introuvable',
  unavailable: 'Article indisponible',
  too_large: 'Image trop lourde (max ~6 Mo)',
  bad_image: 'personImage doit être une URL https ou une image base64 (data URL jpeg/png/webp)',
  quota: 'Quota mensuel atteint',
  failed: "L'essayage a échoué, réessayez",
};

export default async function (req: Request) {
  try {
    const base44 = createClientFromRequest(req);
    const db = base44.asServiceRole.entities;

    // ----- Authentification par clé API (côté serveur de la marque) -----
    const auth = req.headers.get('x-api-key') || (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
    if (!auth || !auth.startsWith('sm_live_') || auth.length > 100) {
      return Response.json({ error: 'Clé API manquante ou invalide' }, { status: 401 });
    }
    const found = await db.Brand.filter({ api_key_hash: await sha256(auth) }, { limit: 1 });
    const brand = found.items[0];
    if (!brand) return Response.json({ error: 'Clé API manquante ou invalide' }, { status: 401 });
    if (brand.approval_status !== 'approved') return Response.json({ error: 'Compte marque non validé' }, { status: 403 });

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') return Response.json({ error: 'Corps JSON invalide' }, { status: 400 });

    // ----- Liste des articles -----
    if (body.action === 'products') {
      const limit = Math.min(50, Math.max(1, Number(body.limit) || 20));
      const r = await db.BrandProduct.filter({ brand_id: brand.id }, { sort: 'title', limit, ...(body.cursor ? { cursor: String(body.cursor) } : {}) });
      return Response.json({ products: r.items.map(productOut), next_cursor: r.next_cursor || null });
    }

    // ----- Statut d'un essayage -----
    if (body.action === 'status') {
      const job = typeof body.jobId === 'string' ? await db.TryOnJob.get(body.jobId).catch(() => null) : null;
      if (!job || job.brand_id !== brand.id) return Response.json({ error: 'Essayage introuvable' }, { status: 404 });
      const live = job.result_uri && new Date(job.expires_at).getTime() > Date.now();
      const resultUrl = live ? (await base44.asServiceRole.integrations.Core.CreateFileSignedUrl({ file_uri: job.result_uri, expires_in: 3600 })).signed_url : null;
      return Response.json({ jobId: job.id, status: job.status, resultUrl, expired: !!job.result_uri && !live });
    }

    // ----- Essayage virtuel -----
    if (body.action === 'tryon') {
      const r = await runTryOn(base44, brand, String(body.productId || ''), String(body.personImage || ''));
      if (r.code === 'done') return Response.json({ jobId: r.jobId, status: 'done', resultUrl: r.resultUrl, product: r.product });
      return Response.json(
        { error: TRYON_ERRORS[r.code], ...(r.jobId ? { jobId: r.jobId, status: 'failed' } : {}) },
        { status: r.httpStatus },
      );
    }

    return Response.json({ error: 'Action inconnue (products, tryon, status)' }, { status: 400 });
  } catch (error) {
    console.error('brandApi error:', error);
    return Response.json({ error: 'Une erreur est survenue' }, { status: 500 });
  }
}