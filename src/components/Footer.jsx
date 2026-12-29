import { Link } from 'react-router-dom';

import { useLang } from '@/lib/i18n';
import { legalText } from '@/lib/legalTexts';
import { getFashionTips } from '@/lib/fashionTipsContent';

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const LINK = 'text-left text-[13.5px] text-muted-foreground hover:text-foreground transition-colors min-h-0';
const COL_TITLE = 'mb-3 text-[10.5px] font-bold uppercase tracking-[0.2em] text-foreground/40';

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="px-5 pb-10 md:px-10">
      <div className="mx-auto mt-16 max-w-[1280px]">
        <div className="rule-glow mb-12" />
        <div className="mb-10 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 overflow-hidden rounded-[11px] ring-1 ring-white/20">
                <img src="/icons/icon-192.png" alt="StyleMe" className="h-full w-full object-cover" />
              </div>
              <span className="font-display text-lg font-bold text-foreground">
                Style<span className="gradient-text">Me</span>
              </span>
            </div>
            <p className="max-w-[260px] text-[13.5px] leading-relaxed text-muted-foreground">{t('whySubtitle')}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className={COL_TITLE}>{t('footerProduct')}</p>
            <button onClick={() => scrollToSection('section-why')} className={LINK}>{t('footerFeatures')}</button>
            <button onClick={() => scrollToSection('section-how')} className={LINK}>{t('footerHowItWorks')}</button>
            <button onClick={() => scrollToSection('section-pricing')} className={LINK}>{t('footerPricing')}</button>
            <button onClick={() => scrollToSection('section-faq')} className={LINK}>{t('footerFaq')}</button>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className={COL_TITLE}>{t('footerSupport')}</p>
            <Link to="/fashion-tips" className={LINK}>{getFashionTips(lang).title}</Link>
            <Link to="/about" className={LINK}>{t('about')}</Link>
            <Link to="/contact" className={LINK}>{t('contactUs')}</Link>
            <Link to="/privacy" className={LINK}>{t('privacyPolicy')}</Link>
            <Link to="/terms" className={LINK}>{t('termsTitle')}</Link>
            <Link to="/legal" className={LINK}>{legalText(lang, 'legalNotice')}</Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.07] pt-6 text-xs text-foreground/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} StyleMe. {t('footerRights')}</p>
          <p className="font-display text-[11px] tracking-[0.18em] uppercase text-foreground/25">AI Fashion Companion</p>
        </div>
      </div>
    </footer>
  );
}