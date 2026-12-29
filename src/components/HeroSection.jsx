import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { uxText } from '@/lib/uxTexts';
import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import BeforeAfterDemo from '@/components/home/BeforeAfterDemo';
import HeroLooks from '@/components/home/HeroLooks';

export default function HeroSection({ onStartAnalysis }) {
  const { t, lang } = useLang();

  return (
    <section className="px-5 md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-center gap-12 pb-4 pt-10 md:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            <span className="eyebrow mb-7">
              <Sparkles className="h-3 w-3 text-aurora-pink" />
              {t('herobadge')}
            </span>

            <h1 className="font-display mb-6 text-[2.75rem] font-bold leading-[0.98] text-foreground sm:text-[3.6rem] lg:text-[4.4rem]">
              {t('heroHeadline1')}
              <br />
              <span className="gradient-text">{t('heroHeadline2')}</span>
            </h1>

            <p className="mb-9 max-w-[520px] text-base leading-relaxed text-muted-foreground md:text-[19px]">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button onClick={onStartAnalysis} className="btn-aurora group">
                {t('getStartedFree')}
                <span className="text-[20px] transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
              <div className="flex flex-col text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground/90">{t('pricingFreeNote')}</span>
                <span>{t('pricingFreeDesc')}</span>
              </div>
            </div>
            <Link to="/example" className="mt-5 inline-block text-sm font-semibold text-foreground underline underline-offset-4 hover:text-aurora-pink">
              {uxText(lang, 'seeExample')}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[42px] bg-gradient-to-br from-primary/25 via-transparent to-aurora-pink/20 blur-3xl" />
            <BeforeAfterDemo />
          </motion.div>
        </div>

        <HeroLooks />
      </div>
    </section>
  );
}