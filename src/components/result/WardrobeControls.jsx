import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Heart } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { toast } from '@/components/ui/use-toast';
import { useLang } from '@/lib/i18n';
import { uxText, OCCASIONS } from '@/lib/uxTexts';

export default function WardrobeControls({ recordId, initialFavorite, initialOccasion }) {
  const { lang } = useLang();
  const queryClient = useQueryClient();
  const [favorite, setFavorite] = useState(!!initialFavorite);
  const [occasion, setOccasion] = useState(initialOccasion || 'none');
  const [busy, setBusy] = useState(false);

  const save = async (changes) => {
    setBusy(true);
    try {
      await base44.functions.invoke('wardrobe', { id: recordId, ...changes });
      if ('is_favorite' in changes) setFavorite(changes.is_favorite);
      if ('occasion' in changes) setOccasion(changes.occasion);
      queryClient.invalidateQueries({ queryKey: ['analysis-history'] });
    } catch {
      toast({ title: uxText(lang, 'saveError'), variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      <button onClick={() => save({ is_favorite: !favorite })} disabled={busy} className="login-aurora gap-2 !px-3 text-sm disabled:opacity-50">
        <Heart className={`h-4 w-4 ${favorite ? 'fill-aurora-pink text-aurora-pink' : ''}`} />
        {uxText(lang, favorite ? 'inFavorites' : 'favorite')}
      </button>
      <select
        value={occasion}
        onChange={(e) => save({ occasion: e.target.value })}
        disabled={busy}
        aria-label={uxText(lang, 'occasion')}
        className="h-12 rounded-xl border border-white/15 bg-card px-3 text-sm text-foreground"
      >
        {OCCASIONS.map((o) => <option key={o} value={o}>{uxText(lang, `occ_${o}`)}</option>)}
      </select>
    </div>
  );
}