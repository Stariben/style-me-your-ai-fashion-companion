import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/i18n';
import { legalText } from '@/lib/legalTexts';

export default function Paywall({ onClose }) {
  const { t, lang } = useLang();
  const [loading, setLoading] = useState(null);
  const [waived, setWaived] = useState(false);

  const PACKS = [
    {
      id: 'pack10',
      label: t('paywallPack10Label'),
      price: t('paywallPack10Price'),
      perUnit: t('paywallPack10Per'),
      highlight: false,
    },
    {
      id: 'pack50',
      label: t('paywallPack50Label'),
      price: t('paywallPack50Price'),
      perUnit: t('paywallPack50Per'),
      highlight: true,
      badge: t('paywallBestValue'),
    },
  ];

  const handleBuy = async (packId) => {
    const isFramed = window.self !== window.top;
    const checkoutTab = isFramed ? window.open('', '_blank') : null;
    if (isFramed && !checkoutTab) {
      alert(t('paywallError'));
      return;
    }
    if (checkoutTab) checkoutTab.opener = null;

    setLoading(packId);
    try {
      const origin = window.location.origin;
      const res = await base44.functions.invoke('stripeCheckout', {
        packId,
        waiverAccepted: waived,
        waiverLang: lang,
        successUrl: `${origin}/analyze?payment=success`,
        cancelUrl: `${origin}/analyze?payment=cancel`,
      });
      const url = res.data?.url;
      if (!url) throw new Error('no url');
      if (checkoutTab) checkoutTab.location.replace(url);
      else window.location.assign(url);
    } catch {
      checkoutTab?.close();
      alert(t('paywallError'));
    } finally {
      setLoading(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-4 backdrop-blur-md sm:items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 60 }}
        transition={{ type: 'spring', damping: 25 }}
        className="surface relative w-full max-w-sm border-white/12 bg-[#120e1f] p-6 shadow-2xl"
      >
        {onClose && (
          <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-aurora-pink text-white shadow-[0_14px_34px_-16px_rgba(140,66,215,0.95)]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground">{t('paywallTitle')}</h2>
          <p className="text-sm text-muted-foreground mt-1">{t('paywallSubtitle')}</p>
        </div>

        {/* Packs */}
        <div className="space-y-3 mb-5">
          {PACKS.map((pack) => (
            <div
              key={pack.id}
              className={`relative flex items-center justify-between rounded-2xl border p-4 ${
                pack.highlight
                  ? 'border-primary/45 bg-gradient-to-r from-primary/20 to-aurora-pink/10'
                  : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              {pack.badge && (
                <span className="absolute -top-2.5 left-4 rounded-full bg-gradient-to-r from-primary to-aurora-pink px-2 py-0.5 text-[10px] font-bold text-white">
                  {pack.badge}
                </span>
              )}
              <div>
                <div className="font-semibold flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-primary" />
                  {pack.label}
                </div>
                <div className="text-xs text-muted-foreground">{pack.perUnit}</div>
              </div>
              <Button
                size="sm"
                variant={pack.highlight ? 'default' : 'outline'}
                className="rounded-xl min-w-[80px]"
                onClick={() => handleBuy(pack.id)}
                disabled={loading !== null || !waived}
              >
                {loading === pack.id ? '...' : pack.price}
              </Button>
            </div>
          ))}
        </div>

        <label className="mb-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <input
            type="checkbox"
            checked={waived}
            onChange={(e) => setWaived(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#8C42D7]"
          />
          <span className="text-[11.5px] leading-snug text-muted-foreground">{legalText(lang, 'withdrawal')}</span>
        </label>
        {!waived && <p className="mb-3 -mt-2 text-center text-[11px] text-aurora-pink">{legalText(lang, 'withdrawalRequired')}</p>}

        <p className="text-[11px] text-center text-muted-foreground">
          {t('paywallSecure')}
        </p>
      </motion.div>
    </motion.div>
  );
}