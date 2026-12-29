import { sha256 } from './brand.ts';

// Credits live in a server-only entity (writes are admin/service-role only).
// Callers must hold the per-user AnalysisLock so the get-or-create cannot race.
export async function getCreditsRecord(db: any, userId: string, email: string) {
  const res = await db.UserCredits.filter({ user_id: userId });
  const list = Array.isArray(res) ? res : res?.items ?? [];
  list.sort((a: any, b: any) => String(a.created_date).localeCompare(String(b.created_date)) || String(a.id).localeCompare(String(b.id)));
  if (list[0]) return list[0];
  // A deleted then re-created account does not get its free analyses back
  const past = await findFreeUsage(db, email);
  return await db.UserCredits.create({ user_id: userId, analysis_credits: 0, free_analyses_used: past?.free_analyses_used || 0 });
}

async function findFreeUsage(db: any, email: string) {
  const res = await db.FreeUsage.filter({ email_hash: await sha256(email.trim().toLowerCase()) });
  return (Array.isArray(res) ? res : res?.items ?? [])[0] || null;
}

// Called on account deletion: only a hash of the email and a counter are kept.
export async function rememberFreeUsage(db: any, email: string, used: number) {
  if (!(used > 0)) return;
  const past = await findFreeUsage(db, email);
  if (!past) {
    await db.FreeUsage.create({ email_hash: await sha256(email.trim().toLowerCase()), free_analyses_used: used });
  } else if (used > (past.free_analyses_used || 0)) {
    await db.FreeUsage.update(past.id, { free_analyses_used: used });
  }
}