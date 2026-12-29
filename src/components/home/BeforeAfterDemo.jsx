import { useState } from 'react';
import { useLang } from '@/lib/i18n';

const DEMO_IMAGE = 'https://media.base44.com/images/public/69c1a602ac220e242945c724/47a28fb4a_generated_9b23d98d.jpg';

const LABELS = {
  fr: ['Avant', 'Après'],
  en: ['Before', 'After'],
  es: ['Antes', 'Después'],
  ru: ['До', 'После'],
  zh: ['之前', '之后'],
  pt: ['Antes', 'Depois'],
};

export default function BeforeAfterDemo() {
  const { lang } = useLang();
  const [pos, setPos] = useState(50);
  const [before, after] = LABELS[lang] || LABELS.fr;
  const imgClass = 'block h-[300px] w-full object-cover md:h-[430px]';

  return (
    <div className="relative rounded-[28px] border border-white/[0.16] bg-white/[0.06] p-2.5 shadow-[0_40px_100px_-45px_rgba(0,0,0,0.95)] backdrop-blur-[18px]">
      <div className="relative overflow-hidden rounded-[20px]">
        <img src={DEMO_IMAGE} alt="" className={imgClass} />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 backdrop-blur-md"
          style={{ opacity: pos / 100 }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 backdrop-blur-md"
          style={{ opacity: 1 - pos / 100 }}
        />

        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
          {before}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
          {after}
        </span>
      </div>

      <div className="flex items-center gap-3.5 px-2 pb-1.5 pt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
        <span>{before}</span>
        <div className="relative flex h-5 flex-1 items-center">
          <div className="h-[4px] w-full rounded-full bg-gradient-to-r from-primary to-aurora-pink" />
          <span
            className="pointer-events-none absolute top-1/2 flex h-[20px] w-[20px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-aurora-pink shadow-[0_0_20px_rgba(244,114,182,0.85)]"
            style={{ left: `${pos}%` }}
          />
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label={`${before} / ${after}`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <span>{after}</span>
      </div>
    </div>
  );
}