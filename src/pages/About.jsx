import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles, Heart, Zap, Users } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import InfoPageHeader from '@/components/info/InfoPageHeader';

export default function About() {
  const navigate = useNavigate();
  const { t } = useLang();

  const highlights = [
    { icon: Zap, label: t('aboutHighlight1') },
    { icon: Heart, label: t('aboutHighlight2') },
    { icon: Users, label: t('aboutHighlight3') },
  ];

  return (
    <div className="min-h-screen pb-16">
      <InfoPageHeader icon={Sparkles} title={t('aboutTitle')} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl px-5 pb-8 pt-8"
      >
        <span className="eyebrow mb-5">StyleMe</span>
        <h1 className="font-display mb-4 text-[28px] font-bold leading-[1.1] text-foreground md:text-[34px]">
          {t('aboutTitle')}
        </h1>

        {/* Brand banner */}
        <div className="surface-accent mb-8 flex items-start gap-4 p-5">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/20">
            <img src="/icons/icon-192.png" alt="StyleMe" className="h-full w-full object-cover" />
          </div>
          <p className="pt-0.5 text-sm leading-relaxed text-foreground">
            <span className="font-semibold">StyleMe — </span>
            {t('aboutBannerText')}
          </p>
        </div>

        <div className="surface mb-8 divide-y divide-white/[0.06] p-6">
          {[t('aboutP1'), t('aboutP2'), t('aboutP3'), t('aboutP4')].filter(Boolean).map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="py-4 text-sm leading-relaxed text-muted-foreground first:pt-0 last:pb-0"
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Highlights */}
        <div className="mb-8 grid gap-2.5 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="surface flex items-start gap-3 p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-aurora-pink text-white">
                <Icon className="h-4 w-4" />
              </span>
              <p className="pt-1 text-[13px] font-semibold leading-snug text-foreground">{label}</p>
            </motion.div>
          ))}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="login-aurora flex h-11 w-full items-center justify-center gap-2 !text-sm"
        >
          <ChevronLeft className="h-4 w-4" />
          {t('back')}
        </button>
      </motion.div>
    </div>
  );
}