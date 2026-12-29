import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, User, Clock, Lightbulb } from 'lucide-react';
import { getFashionTips } from '@/lib/fashionTipsContent';
import { useLang } from '@/lib/i18n';
import { useCamera } from '@/lib/CameraContext';
import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const { isCameraOpen } = useCamera();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    base44.auth.isAuthenticated().then(setIsAuthenticated);
  }, []);

  if (isCameraOpen || !isAuthenticated) return null;

  const tabs = [
    { path: '/analyze', label: 'StyleMe', icon: Sparkles },
    { path: '/history', label: t('history'), icon: Clock },
    { path: '/fashion-tips', label: getFashionTips(lang).nav, icon: Lightbulb },
    { path: '/account', label: t('account'), icon: User },
  ];

  if (!tabs.some((tab) => tab.path === pathname)) return null;

  return createPortal(
    <nav
      className="dock fixed bottom-0 left-0 right-0 z-40 flex rounded-t-[22px] md:bottom-5 md:left-1/2 md:right-auto md:w-[430px] md:-translate-x-1/2 md:rounded-2xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {tabs.map(({ path, label, icon: Icon }) => {
        const active = pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path, { replace: active })}
            className="relative flex flex-1 flex-col items-center justify-center gap-1 py-2.5"
          >
            {active && (
              <motion.span
                layoutId="nav-active"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-x-2 inset-y-1.5 rounded-xl border border-white/10 bg-gradient-to-b from-primary/30 to-aurora-pink/10"
              />
            )}
            <Icon
              className={`relative h-[19px] w-[19px] transition-colors ${active ? 'text-white' : 'text-muted-foreground'}`}
              strokeWidth={active ? 2.4 : 2}
            />
            <span
              className={`relative text-[10px] font-semibold tracking-tight transition-colors ${
                active ? 'text-white' : 'text-muted-foreground'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>,
    document.body
  );
}