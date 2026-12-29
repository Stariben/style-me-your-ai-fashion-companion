import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export default function CTASection({ onStartAnalysis }) {
  const { t } = useLang();

  return (
    <section className="px-5 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mt-6 max-w-[1280px]"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-white/[0.08] to-white/[0.02] px-6 py-14 text-center shadow-[0_40px_100px_-50px_rgba(140,66,215,0.9)] md:px-12 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_125%,rgba(140,66,215,0.45),transparent_62%)]" />
          <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-aurora-pink/20 blur-[100px]" />
          <div className="relative z-10">
            <span className="eyebrow mb-6">
              <Sparkles className="h-3 w-3 text-aurora-pink" />
              StyleMe AI
            </span>
            <h2 className="font-display mx-auto mb-4 max-w-2xl text-[2rem] font-bold leading-[1.08] text-foreground md:text-[2.9rem]">
              {t('ctaTitle')}
            </h2>
            <p className="mx-auto mb-9 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-lg">
              {t('ctaSubtitle')}
            </p>
            <button onClick={onStartAnalysis} className="btn-aurora group">
              {t('ctaButton')}
              <span className="text-[20px] transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}