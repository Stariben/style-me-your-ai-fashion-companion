import { motion } from 'framer-motion';
import { Eye, ShieldCheck, Palette, BookMarked } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import AuroraSection from '@/components/home/AuroraSection';

const FEATURES = [
  { icon: Eye, titleKey: 'featureVisualTryOnTitle', descKey: 'featureVisualTryOnDesc' },
  { icon: ShieldCheck, titleKey: 'featurePrivacyTitle', descKey: 'featurePrivacyDesc' },
  { icon: Palette, titleKey: 'featureStyleTitle', descKey: 'featureStyleDesc' },
  { icon: BookMarked, titleKey: 'featureSaveTitle', descKey: 'featureSaveDesc' },
];

export default function WhySection() {
  const { t } = useLang();

  return (
    <AuroraSection id="section-why" title={t('whyTitle')} subtitle={t('whySubtitle')}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="surface surface-hover group relative overflow-hidden p-6 md:p-8"
            >
              <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_12px_28px_-12px_rgba(140,66,215,0.9)]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-display text-sm font-bold text-white/15">0{i + 1}</span>
              </div>
              <h3 className="font-display mb-2 text-[19px] font-semibold leading-tight text-foreground md:text-[21px]">
                {t(f.titleKey)}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{t(f.descKey)}</p>
            </motion.article>
          );
        })}
      </div>
    </AuroraSection>
  );
}