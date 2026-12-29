import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { legalText } from '@/lib/legalTexts';

export default function AiBadge({ className = '' }) {
  const { lang } = useLang();
  return (
    <span
      className={`pointer-events-none absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-md ${className}`}
    >
      <Sparkles className="h-3 w-3 text-aurora-pink" />
      {legalText(lang, 'aiLabel')}
    </span>
  );
}