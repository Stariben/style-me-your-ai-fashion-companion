import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, Share, X, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';
import { useNavigate } from 'react-router-dom';

function isIOS() {
  const ua = navigator.userAgent || navigator.vendor || '';
  return /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isInStandaloneMode() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true || window.navigator.standalone === 1;
}

const iosInstallStrings = {
  fr: { title: "Installer StyleMe", subtitle: "Ajoutez l'app sur votre écran d'accueil", step1: <><strong>Partager</strong> <Share className="inline h-4 w-4 text-blue-500" /> en bas de Safari</>, step2: <>Faites défiler et appuyez sur <strong>« Sur l'écran d'accueil »</strong></>, step3: <>Appuyez sur <strong>Ajouter</strong> en haut à droite</> },
  en: { title: "Install StyleMe", subtitle: "Add the app to your home screen", step1: <>Tap <strong>Share</strong> <Share className="inline h-4 w-4 text-blue-500" /> at the bottom of Safari</>, step2: <>Scroll and tap <strong>"Add to Home Screen"</strong></>, step3: <>Tap <strong>Add</strong> in the top right</> },
  es: { title: "Instalar StyleMe", subtitle: "Añade la app a tu pantalla de inicio", step1: <>Pulsa <strong>Compartir</strong> <Share className="inline h-4 w-4 text-blue-500" /> en la parte inferior de Safari</>, step2: <>Desplázate y pulsa <strong>"En la pantalla de inicio"</strong></>, step3: <>Pulsa <strong>Añadir</strong> en la esquina superior derecha</> },
  ru: { title: "Установить StyleMe", subtitle: "Добавьте приложение на главный экран", step1: <>Нажмите <strong>Поделиться</strong> <Share className="inline h-4 w-4 text-blue-500" /> внизу Safari</>, step2: <>Прокрутите и нажмите <strong>«На экран «Домой»»</strong></>, step3: <>Нажмите <strong>Добавить</strong> в правом верхнем углу</> },
  zh: { title: "安装 StyleMe", subtitle: "将应用添加到主屏幕", step1: <>点击 Safari 底部的<strong>分享</strong> <Share className="inline h-4 w-4 text-blue-500" /></>, step2: <>滚动并点击<strong>「添加到主屏幕」</strong></>, step3: <>点击右上角的<strong>添加</strong></> },
  pt: { title: "Instalar StyleMe", subtitle: "Adicione o app à sua tela inicial", step1: <>Toque em <strong>Compartilhar</strong> <Share className="inline h-4 w-4 text-blue-500" /> na parte inferior do Safari</>, step2: <>Role e toque em <strong>"Adicionar à Tela de Início"</strong></>, step3: <>Toque em <strong>Adicionar</strong> no canto superior direito</> },
};

function IOSInstallModal({ onClose, lang }) {
  const s = iosInstallStrings[lang] || iosInstallStrings['fr'];
  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-end justify-center p-4" onClick={onClose}>
      <div
        className="bg-card rounded-3xl w-full max-w-sm shadow-2xl relative mb-2 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground z-10">
          <X className="h-5 w-5" />
        </button>
        <div className="overflow-y-auto p-6">
          <div className="text-center mb-5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden mx-auto mb-3 shadow-md">
              <img src="/icons/icon-192.png" alt="StyleMe" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-lg font-bold">{s.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{s.subtitle}</p>
          </div>
          <ol className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span>{s.step1}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span>{s.step2}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span>{s.step3}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function InstallPWAButton() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showAndroidButton, setShowAndroidButton] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const { lang } = useLang();

  const ios = typeof navigator !== 'undefined' && isIOS();
  const standalone = typeof window !== 'undefined' && isInStandaloneMode();

  useEffect(() => {
    if (ios || standalone) return;
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowAndroidButton(true);
    };
    const installedHandler = () => setShowAndroidButton(false);
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleAndroidInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setShowAndroidButton(false);
    setDeferredPrompt(null);
  };

  if (standalone) return null;

  // Show iOS modal button for iOS devices (including iPadOS)
  if (ios) {
    return (
      <>
        <Button
          onClick={() => setShowIOSModal(true)}
          variant="outline"
          size="sm"
          className="gap-2 rounded-full border-white/12 bg-white/[0.05] text-foreground hover:border-white/25 hover:bg-white/10"
        >
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Installer</span>
        </Button>
        {showIOSModal && <IOSInstallModal onClose={() => setShowIOSModal(false)} lang={lang || 'fr'} />}
      </>
    );
  }

  if (!showAndroidButton) return null;

  return (
    <Button onClick={handleAndroidInstall} variant="outline" size="sm" className="gap-2 rounded-full border-white/12 bg-white/[0.05] text-foreground hover:border-white/25 hover:bg-white/10">
      <Download className="h-4 w-4" />
      <span className="hidden sm:inline">Installer</span>
    </Button>
  );
}

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const navigate = useNavigate();
  const handleLogin = () => navigate('/login');

  const NAV = [
    { label: t('footerFeatures'), id: 'section-why' },
    { label: t('footerHowItWorks'), id: 'section-how' },
    { label: t('headerPricing'), id: 'section-pricing' },
    { label: t('footerFaq'), id: 'section-faq' },
  ];

  const goTo = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 md:px-8 md:pt-5">
      <div
        className={`aurora-rise mx-auto max-w-[1280px] rounded-2xl transition-all duration-300 ${
          scrolled || menuOpen ? 'dock px-4 md:px-5' : 'border border-transparent px-2 md:px-3'
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 md:h-[70px]">
          {/* Brand */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[13px] ring-1 ring-white/20">
              <img src="/icons/icon-192.png" alt="StyleMe" className="h-full w-full object-cover" />
            </div>
            <span className="font-display text-[21px] font-bold text-foreground">
              Style<span className="gradient-text">Me</span>
            </span>
          </button>

          {/* Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="min-h-0 rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:bg-white/[0.06] hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <InstallPWAButton />
            <button onClick={handleLogin} className="login-aurora !px-4 !py-2.5 !text-sm">
              {t('loginBtn')}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-foreground md:hidden"
            >
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            menuOpen ? 'max-h-72 pb-4 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid gap-1 border-t border-white/10 pt-3">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="min-h-0 rounded-xl px-3 py-3 text-left text-sm font-semibold text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}