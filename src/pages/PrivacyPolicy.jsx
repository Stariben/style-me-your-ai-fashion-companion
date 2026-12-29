import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { privacyExtra, applyPrivacyFixes } from '@/lib/privacyExtra';
import { motion } from 'framer-motion';
import InfoPageHeader from '@/components/info/InfoPageHeader';

export default function PrivacyPolicy() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const base = t('privacySections');
  const sections = Array.isArray(base) ? [...applyPrivacyFixes(lang, base), ...privacyExtra(lang)] : base;

  return (
    <div className="min-h-screen pb-16">
      <InfoPageHeader icon={Shield} title={t('privacyPolicy')} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl px-5 pb-8 pt-8"
      >
        <span className="eyebrow mb-5">
          <Shield className="h-3 w-3 text-aurora-pink" />
          {t('privacyLastUpdate')}
        </span>
        <h1 className="font-display mb-6 text-[28px] font-bold leading-[1.1] text-foreground md:text-[34px]">
          {t('privacyPolicy')}
        </h1>

        {/* Key commitment banner */}
        <div className="surface-accent mb-6 flex items-start gap-4 p-5">
          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-aurora-pink" />
          <p className="text-sm leading-relaxed text-foreground">
            <span className="font-semibold">{t('privacyKeyCommitment')} </span>
            {t('privacyKeyCommitmentText')}
          </p>
        </div>

        <div className="surface divide-y divide-white/[0.06] p-6">
          {Array.isArray(sections) && sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="py-5 first:pt-0 last:pb-0"
            >
              <h2 className="mb-2 flex items-baseline gap-2.5 text-sm font-semibold text-foreground">
                <span className="font-display text-[11px] text-aurora-pink/70">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.content}</p>
            </motion.div>
          ))}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="login-aurora mt-8 flex h-11 w-full items-center justify-center gap-2 !text-sm"
        >
          <ChevronLeft className="h-4 w-4" />
          {t('back')}
        </button>
      </motion.div>
    </div>
  );
}