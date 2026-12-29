import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Clock, Headphones } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { motion } from 'framer-motion';
import InfoPageHeader from '@/components/info/InfoPageHeader';

export default function Contact() {
  const navigate = useNavigate();
  const { t } = useLang();

  return (
    <div className="min-h-screen pb-16">
      <InfoPageHeader icon={Headphones} title={t('contactUs')} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl px-5 pb-8 pt-8"
      >
        <span className="eyebrow mb-5">
          <Headphones className="h-3 w-3 text-aurora-pink" />
          {t('footerSupport')}
        </span>
        <h1 className="font-display mb-4 text-[28px] font-bold leading-[1.1] text-foreground md:text-[34px]">
          {t('contactUs')}
        </h1>

        {/* Banner */}
        <div className="surface-accent mb-8 flex items-start gap-4 p-5">
          <Headphones className="mt-0.5 h-5 w-5 shrink-0 text-aurora-pink" />
          <p className="text-sm leading-relaxed text-foreground">
            <span className="font-semibold">{t('contactUs')} — </span>
            {t('contactBannerText')}
          </p>
        </div>

        <div className="mb-8">
          <motion.a
            href="mailto:contact@styleme.app"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="surface surface-hover flex items-center gap-4 p-5"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_14px_34px_-16px_rgba(140,66,215,0.95)]">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Email</p>
              <p className="mt-1 truncate text-[15px] font-semibold text-foreground">contact@styleme.app</p>
            </div>
          </motion.a>
        </div>

        <div className="mb-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          <span>24–48h</span>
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