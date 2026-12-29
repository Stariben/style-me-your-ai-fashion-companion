import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const OCCASIONS = ['none', 'casual', 'work', 'evening', 'sport', 'special'];

// Lets a user set favorite / occasion on their own analyses (the entity itself is admin-write only).
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { id, is_favorite, occasion } = await req.json();
    const changes: Record<string, unknown> = {};
    if (typeof is_favorite === 'boolean') changes.is_favorite = is_favorite;
    if (OCCASIONS.includes(occasion)) changes.occasion = occasion;
    if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id) || !Object.keys(changes).length) {
      return Response.json({ error: 'Requête invalide' }, { status: 400 });
    }

    const db = base44.asServiceRole.entities;
    const record = await db.AnalysisHistory.get(id).catch(() => null);
    if (!record || (record.user_id !== user.id && record.created_by_id !== user.id)) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }
    await db.AnalysisHistory.update(id, changes);
    return Response.json({ updated: true });
  } catch (error) {
    console.error('wardrobe error:', error);
    return Response.json({ error: 'Une erreur est survenue' }, { status: 500 });
  }
});