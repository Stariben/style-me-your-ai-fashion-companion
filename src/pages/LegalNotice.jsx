import { Scale } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { legalText } from '@/lib/legalTexts';
import InfoPageHeader from '@/components/info/InfoPageHeader';

// TODO (owner): fill in your real company details below.
const TBD = '[À compléter]';
const PUBLISHER = { name: 'StyleMe', status: TBD, address: TBD, director: TBD, host: TBD };

export default function LegalNotice() {
  const { lang } = useLang();
  const L = (k) => legalText(lang, k);
  const rows = [
    [L('publisher'), PUBLISHER.name],
    [L('status'), PUBLISHER.status],
    [L('address'), PUBLISHER.address],
    [L('director'), PUBLISHER.director],
    [L('contact'), L('contactText')],
    [L('host'), PUBLISHER.host],
  ];
  const blocks = [[L('ai'), L('aiText')], [L('withdrawalTitle'), L('withdrawalText')]];

  return (
    <div className="min-h-screen pb-16">
      <InfoPageHeader icon={Scale} title={L('legalTitle')} />
      <div className="mx-auto max-w-3xl px-5 pt-8">
        <h1 className="font-display mb-3 text-[28px] font-bold text-foreground md:text-[34px]">{L('legalTitle')}</h1>
        <p className="mb-6 text-sm text-muted-foreground">{L('legalIntro')}</p>
        <div className="surface divide-y divide-white/[0.06] p-6">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[220px_1fr]">
              <p className="text-sm font-semibold text-foreground">{k}</p>
              <p className="text-sm text-muted-foreground">{v}</p>
            </div>
          ))}
        </div>
        <div className="surface mt-5 space-y-5 p-6">
          {blocks.map(([k, v]) => (
            <div key={k}>
              <h2 className="mb-1 font-display text-base font-semibold text-foreground">{k}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}