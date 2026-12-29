import { Camera } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { uxText } from '@/lib/uxTexts';

export default function PhotoTips() {
  const { lang } = useLang();
  return (
    <div className="glass-soft rounded-2xl p-4">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Camera className="h-4 w-4 text-aurora-pink" />
        {uxText(lang, 'tipsTitle')}
      </p>
      <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        {['tipFull', 'tipLight', 'tipOutfit'].map((key) => <li key={key}>{uxText(lang, key)}</li>)}
      </ul>
    </div>
  );
}