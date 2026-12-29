import { motion } from 'framer-motion';
import { Camera, Image, Wand2 } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import AuroraSection from '@/components/home/AuroraSection';

const STEPS = [
  { icon: Camera, num: '01', titleKey: 'step1Title', descKey: 'step1Desc' },
  { icon: Image, num: '02', titleKey: 'step2Title', descKey: 'step2Desc' },
  { icon: Wand2, num: '03', titleKey: 'step3Title', descKey: 'step3Desc' },
];

export default function HowItWorksSection({ onStartAnalysis }) {
  const { t } = useLang();

  return (
    <AuroraSection id="section-how" title={t('howItWorksTitle')} subtitle={t('howItWorksSubtitle')}>
      <div className="relative">
        <div className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="surface relative overflow-hidden p-6 md:p-7"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-background/70 backdrop-blur">
                    <Icon className="h-5 w-5 text-aurora-pink" />
                  </div>
                  <span className="font-display text-[34px] font-bold leading-none text-white/12">{step.num}</span>
                </div>
                <h3 className="font-display mb-2 text-[20px] font-semibold leading-tight text-foreground">
                  {t(step.titleKey)}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(step.descKey)}</p>
              </motion.article>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex justify-center"
      >
        <button onClick={onStartAnalysis} className="btn-aurora">
          {t('startNow')}
        </button>
      </motion.div>
    </AuroraSection>
  );
}