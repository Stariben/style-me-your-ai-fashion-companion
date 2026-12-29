import { motion } from 'framer-motion';
import { Check, Zap, Sparkles } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import AuroraSection from '@/components/home/AuroraSection';

const PACKS = [
  { labelKey: 'paywallPack10Label', priceKey: 'paywallPack10Price', perKey: 'paywallPack10Per', best: false },
  { labelKey: 'paywallPack50Label', priceKey: 'paywallPack50Price', perKey: 'paywallPack50Per', best: true },
];

export default function PricingSection({ onStartAnalysis }) {
  const { t } = useLang();

  return (
    <AuroraSection id="section-pricing" title={t('pricingTitle')} subtitle={t('pricingSubtitle')}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="surface flex flex-col p-6 md:p-7"
        >
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05]">
            <Sparkles className="h-5 w-5 text-aurora-pink" />
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground">{t('pricingFreeLabel')}</h3>
          <p className="mb-6 mt-1 text-sm text-muted-foreground">{t('pricingFreeDesc')}</p>
          <p className="font-display text-[42px] font-bold leading-none text-foreground">0€</p>
          <p className="mt-3 text-xs text-muted-foreground">{t('pricingFreeNote')}</p>
        </motion.div>

        {PACKS.map((pack, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className={`relative flex flex-col p-6 md:p-7 ${pack.best ? 'surface-accent' : 'surface'}`}
          >
            {pack.best && (
              <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-primary to-aurora-pink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-primary/30">
                {t('paywallBestValue')}
              </span>
            )}
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_12px_28px_-14px_rgba(140,66,215,0.95)]">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">{t(pack.labelKey)}</h3>
            <p className="mb-6 mt-1 text-sm text-muted-foreground">{t(pack.perKey)}</p>
            <p className="font-display text-[42px] font-bold leading-none text-foreground">{t(pack.priceKey)}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.28 }}
        className="mx-auto mt-9 grid max-w-2xl gap-2.5 sm:grid-cols-3"
      >
        {[t('pricingFeature1'), t('pricingFeature2'), t('pricingFeature3')].map((f, i) => (
          <div
            key={i}
            className="flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3 text-[13px] leading-snug text-muted-foreground"
          >
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aurora-pink" />
            {f}
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.36 }}
        className="mt-9 text-center"
      >
        <button onClick={onStartAnalysis} className="btn-aurora">
          {t('getStartedFree')}
        </button>
        <p className="mt-3 text-xs text-muted-foreground">{t('paywallSecure')}</p>
      </motion.div>
    </AuroraSection>
  );
}