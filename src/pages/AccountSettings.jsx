import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, LogOut, Clock, Shield, Mail, CheckCircle2, X, ChevronRight, Store } from 'lucide-react';
import useBrandAccess from '@/hooks/useBrandAccess';
import { useLang } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/lib/AuthContext';
import { motion } from 'framer-motion';
import AccountDataSection from '@/components/AccountDataSection';

export default function AccountSettings() {
  const { user } = useAuth();
  const { t, lang } = useLang();
  const hasBrandAccess = useBrandAccess();
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({ subject: '', message: '' });
  const [sendingContact, setSendingContact] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => base44.auth.logout('/');

  const handleContactSubmit = async () => {
    if (!contactForm.subject.trim() || !contactForm.message.trim()) return;
    setSendingContact(true);
    try {
      await base44.functions.invoke('sendContactEmail', {
        type: 'contact',
        subject: contactForm.subject,
        message: contactForm.message,
      });
      setContactForm({ subject: '', message: '' });
      setContactSent(true);
      setTimeout(() => { setContactSent(false); setShowContactForm(false); }, 2500);
    } catch (err) {

      alert(t('contactError') || 'Erreur, réessayez plus tard');
    } finally {
      setSendingContact(false);
    }
  };

  const brandLabels = { fr: 'Espace marques', en: 'Brand space', es: 'Espacio de marcas', ru: 'Кабинет брендов', zh: '品牌专区', pt: 'Espaço de marcas' };

  const menuItems = [
    ...(hasBrandAccess ? [{ icon: Store, label: brandLabels[lang] || brandLabels.fr, onClick: () => navigate('/brand') }] : []),
    { icon: Shield, label: t('privacyPolicy'), onClick: () => navigate('/privacy') },
    { icon: Clock, label: t('analysisHistory'), onClick: () => navigate('/history') },
    { icon: Mail, label: t('contactUs'), onClick: () => setShowContactForm(true) },
    { icon: LogOut, label: t('logOut'), onClick: handleLogout },
  ];

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5 pb-32">
      <div className="pb-6 pt-8">
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-foreground">{t('accountSettings')}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{t('manageAccount')}</p>
      </div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4"
      >
        <div className="surface-accent flex items-center gap-4 p-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_14px_34px_-16px_rgba(140,66,215,0.95)]">
            <UserCircle className="h-7 w-7" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-[17px] font-semibold text-foreground">{user?.full_name || 'User'}</p>
            <p className="truncate text-[13px] text-muted-foreground">{user?.email || ''}</p>
          </div>
        </div>
      </motion.div>

      {/* Menu items */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="surface overflow-hidden p-1.5"
      >
        {menuItems.map(({ icon: MenuIcon, label, onClick }, i) => (
          <button
            key={i}
            onClick={onClick}
            className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-3.5 text-left transition-colors hover:bg-white/[0.06] ${i < menuItems.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <MenuIcon className="h-4 w-4 text-muted-foreground" />
            </span>
            <span className="flex-1 text-sm font-semibold text-foreground">{label}</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
          </button>
        ))}
      </motion.div>

      <AccountDataSection />

      {/* Contact form sheet */}
      {showContactForm && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/65 backdrop-blur-md">
          <div className="max-h-[90vh] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-[#0e0b18]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
            {contactSent ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/10">
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                </div>
                <p className="font-bold text-lg">{t('contactMessageSent')}</p>
                <p className="text-sm text-muted-foreground">{t('contactMessageSentDesc')}</p>
              </div>
            ) : (
              <>
                <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-[#0e0b18] px-5 pb-3 pt-5">
                  <h2 className="font-bold text-lg">{t('contactUs')}</h2>
                  <button onClick={() => setShowContactForm(false)} className="h-9 w-9 rounded-full bg-muted flex items-center justify-center">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-5 space-y-4 pb-8">
                  <Input
                    placeholder={t('contactSubjectPlaceholder')}
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="h-11 rounded-xl border-white/12 bg-white/[0.04]"
                  />
                  <Textarea
                    placeholder={t('contactMessagePlaceholder')}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="h-32 rounded-xl border-white/12 bg-white/[0.04]"
                  />
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setShowContactForm(false)}>
                      {t('cancel')}
                    </Button>
                    <Button
                      className="btn-aurora flex-1 !rounded-xl !py-3 !text-[15px]"
                      onClick={handleContactSubmit}
                      disabled={sendingContact || !contactForm.subject.trim() || !contactForm.message.trim()}
                    >
                      {sendingContact ? t('contactSending') : t('contactSend')}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}