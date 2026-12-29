import { Heart } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { uxText, OCCASIONS } from '@/lib/uxTexts';

const FIELD = 'h-10 rounded-xl border border-white/12 bg-card px-3 text-xs font-semibold text-foreground';

export default function WardrobeFilters({ filters, onChange }) {
  const { lang } = useLang();
  const set = (changes) => onChange({ ...filters, ...changes });

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <button onClick={() => set({ favorites: !filters.favorites })} aria-pressed={filters.favorites} className={`${FIELD} inline-flex items-center gap-1.5`}>
        <Heart className={`h-3.5 w-3.5 ${filters.favorites ? 'fill-aurora-pink text-aurora-pink' : ''}`} />
        {uxText(lang, 'favoritesOnly')}
      </button>
      <select value={filters.occasion} onChange={(e) => set({ occasion: e.target.value })} aria-label={uxText(lang, 'occasion')} className={FIELD}>
        <option value="">{uxText(lang, 'allOccasions')}</option>
        {OCCASIONS.filter((o) => o !== 'none').map((o) => <option key={o} value={o}>{uxText(lang, `occ_${o}`)}</option>)}
      </select>
      <select value={filters.sort} onChange={(e) => set({ sort: e.target.value })} className={FIELD}>
        <option value="-created_date">{uxText(lang, 'sortDate')}</option>
        <option value="-match_score">{uxText(lang, 'sortScore')}</option>
      </select>
    </div>
  );
}