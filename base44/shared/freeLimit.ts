// Daily ceilings on FREE analyses (paid credits are never limited). Days start at 00:00 UTC.
const DAILY_FREE_TOTAL = 50; // all accounts together: protects AI credits from mass sign-ups
const DAILY_FREE_PER_USER = 6; // failed attempts are refunded to the user but still cost AI credits

// Claim-then-verify, so simultaneous requests cannot slip past the ceiling.
export async function claimFreeAnalysis(db: any, userId: string): Promise<boolean> {
  const day = new Date();
  day.setUTCHours(0, 0, 0, 0);
  const since = { $gte: day.toISOString() };
  const claim = await db.FreeAnalysisClaim.create({ user_id: userId });
  const count = async (query: any, max: number) => {
    const r = await db.FreeAnalysisClaim.filter({ ...query, created_date: since }, '-created_date', max + 1);
    return (Array.isArray(r) ? r : r?.items ?? []).length;
  };
  const [total, mine] = await Promise.all([
    count({}, DAILY_FREE_TOTAL),
    count({ user_id: userId }, DAILY_FREE_PER_USER),
  ]);
  if (total <= DAILY_FREE_TOTAL && mine <= DAILY_FREE_PER_USER) return true;
  await db.FreeAnalysisClaim.delete(claim.id).catch(() => {});
  return false;
}