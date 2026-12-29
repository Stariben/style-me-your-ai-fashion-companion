import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang, translations } from '@/lib/i18n';

const LANGUAGES = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
];

export default function LanguagePicker() {
  const { langChosen, setLang } = useLang();
  const [selected, setSelected] = useState('fr');

  // Live translation from the selected language (before confirming)
  const tPreview = (key) => translations[selected]?.[key] ?? translations['fr'][key] ?? key;

  if (langChosen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center"
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="surface w-full max-w-sm rounded-t-3xl border-white/12 bg-[#120e1f] p-6 pb-10 shadow-2xl sm:rounded-3xl sm:pb-6"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 text-4xl">🌍</div>
            <h2 className="font-display text-xl font-semibold text-foreground">{tPreview('chooseLanguage')}</h2>
            <p className="text-sm text-muted-foreground mt-1">{tPreview('languageSubtitle')}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all active:scale-95 ${
                  selected === lang.code
                    ? 'border-primary/60 bg-gradient-to-r from-primary/25 to-aurora-pink/10 font-semibold text-white'
                    : 'border-white/10 bg-white/[0.04] text-foreground hover:border-white/20'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setLang(selected)}
            className="btn-aurora w-full !rounded-xl !py-3.5 !text-base"
          >
            {tPreview('confirm')}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}