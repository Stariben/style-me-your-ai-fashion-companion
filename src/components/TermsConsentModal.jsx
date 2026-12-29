import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';
import { base44 } from '@/api/base44Client';
import { ShieldCheck } from 'lucide-react';

// The modal steps aside on these pages so their content can be read
const READABLE_PATHS = ['/terms', '/privacy'];

export default function TermsConsentModal({ userId }) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);

  const [saving, setSaving] = useState(false);

  const { pathname } = useLocation();

  // Always ask the server: it knows the current terms version
  useEffect(() => {
    if (!userId) return;
    base44.functions.invoke('termsConsent', { action: 'get' })
      .then((res) => setVisible(!res.data?.accepted))
      .catch(() => setVisible(true));
  }, [userId]);

  const handleAccept = async () => {
    setSaving(true);
    try {
      await base44.functions.invoke('termsConsent', { action: 'accept' });
      setVisible(false);
    } catch {
      alert(t('errorOccurred'));
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {visible && !READABLE_PATHS.includes(pathname) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-end justify-center"
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="w-full max-w-lg rounded-t-3xl border-t border-white/10 bg-[#0e0b18] p-6 pb-10 shadow-2xl"
          >
            {/* Icon */}
            <div className="mb-4 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_14px_34px_-16px_rgba(140,66,215,0.95)]">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>

            <h2 className="mb-2 text-center font-display text-xl font-semibold text-foreground">
              {t('consentModalTitle')}
            </h2>
            <p className="text-sm text-muted-foreground text-center mb-6 leading-relaxed">
              {t('consentModalDesc')}
            </p>

            {/* Checkbox */}
            <label className="flex items-start gap-3 cursor-pointer mb-6 select-none">
              <div
                onClick={() => setChecked((v) => !v)}
                className={`mt-0.5 h-5 w-5 rounded-md border-2 shrink-0 flex items-center justify-center transition-colors ${
                  checked ? 'bg-primary border-primary' : 'border-muted-foreground/40 bg-background'
                }`}
              >
                {checked && (
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 12 12">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-foreground leading-relaxed" onClick={() => setChecked((v) => !v)}>
                {t('consentCheckboxPre')}{' '}
                <Link
                  to="/terms"
                  className="text-primary underline underline-offset-2 font-medium"
                  onClick={(e) => e.stopPropagation()}
                >
                  {t('termsTitle')}
                </Link>{' '}
                {t('consentCheckboxMid')}{' '}
                <Link
                  to="/privacy"
                  className="text-primary underline underline-offset-2 font-medium"
                  onClick={(e) => e.stopPropagation()}
                >
                  {t('privacyPolicy')}
                </Link>
              </span>
            </label>

            <Button
              onClick={handleAccept}
              disabled={!checked || saving}
              className="btn-aurora w-full !rounded-xl !py-3.5 !text-base disabled:opacity-40"
            >
              {t('consentAccept')}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}