import { useState, useCallback, useEffect, useRef } from 'react';
import AnalysisError from '@/components/analyze/AnalysisError';
import { uxText } from '@/lib/uxTexts';
import { useMutation } from '@tanstack/react-query';
import { useLang } from '@/lib/i18n';
import { Sparkles, RefreshCw } from 'lucide-react';
import usePullToRefresh from '../hooks/usePullToRefresh';
import { base44 } from '@/api/base44Client';
import { toast } from '@/components/ui/use-toast';
import { AnimatePresence, motion } from 'framer-motion';

import PhotoUploader from '../components/PhotoUploader';
import ResultCard from '../components/ResultCard';
import AnalyzingOverlay from '../components/AnalyzingOverlay';
import Paywall from '../components/Paywall';

const FREE_ANALYSES = 3;

export default function Analyze() {
  const { t, lang } = useLang();

  const [personImage, setPersonImage] = useState(null);
  const [outfitImage, setOutfitImage] = useState(null);
  const [result, setResult] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [userData, setUserData] = useState(null);
  const [historyId, setHistoryId] = useState(null);
  const resultRef = useRef(null);

  // Pre-fill the remembered photo, without replacing one the user just added
  useEffect(() => {
    base44.auth.me().then((me) => {
      if (me.saved_person_photo) setPersonImage((current) => current || me.saved_person_photo);
    });
  }, []);

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [result]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPaymentSuccess = params.get('payment') === 'success';
    const stripeSessionId = params.get('session_id');
    if (params.get('payment')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    if (params.get('payment') === 'cancel') {
      toast({ title: t('paymentCancelTitle'), description: t('paymentCancelDesc') });
    }

    let cancelled = false;
    let pollTimer = null;

    const fetchCredits = async () => {
      const me = await base44.auth.me();
      const res = await base44.entities.UserCredits.filter({ user_id: me.id }, { limit: 1 });
      return res.items[0] || { analysis_credits: 0, free_analyses_used: 0 };
    };

    const loadUser = async () => {
      const user = await fetchCredits();
      if (cancelled) return;
      setUserData(user);

      if (isPaymentSuccess) {
        toast({ title: t('paymentSuccessTitle'), description: t('paymentSuccessDesc') });
        // Verify the payment with Stripe and grant the credits (idempotent with the webhook)
        if (stripeSessionId) {
          await base44.functions.invoke('stripeCheckout', { action: 'confirm', sessionId: stripeSessionId }).catch(() => {});
          if (cancelled) return;
          setUserData(await fetchCredits());
        }
        let attempts = 0;
        const creditsBefore = user?.analysis_credits || 0;
        const poll = async () => {
          if (cancelled) return;
          attempts++;
          const u = await fetchCredits();
          if (cancelled) return;
          setUserData(u);
          if ((u?.analysis_credits || 0) > creditsBefore) return; // credits updated ✓
          if (attempts < 12) pollTimer = setTimeout(poll, 2000); // keep polling up to ~24s
        };
        pollTimer = setTimeout(poll, 2000);
      }
    };
    loadUser();

    return () => {
      cancelled = true;
      if (pollTimer) clearTimeout(pollTimer);
    };
  }, []);

  const freeUsed = userData?.free_analyses_used || 0;
  const paidCredits = userData?.analysis_credits || 0;
  // Allow if userData not yet loaded (server will enforce quota) or quota available
  const canUseApp = !userData || freeUsed < FREE_ANALYSES || paidCredits > 0;

  const handleReset = useCallback(() => {
    setOutfitImage(null);
    setResult(null);
    setGeneratedImage(null);
  }, []);

  const analyzeMutation = useMutation({
    onMutate: () => {
      setResult(null);
      setGeneratedImage(null);
    },
    mutationFn: async ({ personImg, outfitImg }) => {
      const res = await base44.functions.invoke('analyzeOutfit', {
        personImg,
        outfitImg,
        lang,
      });

      if (res.data?.needsPayment) {
        setShowPaywall(true);
        throw new Error('quota_exceeded');
      }

      if (!res.data?.analysis || !res.data?.imageUrl) {
        throw new Error(res.data?.error || 'Analyse échouée');
      }

      return { analysis: res.data.analysis, imageUrl: res.data.imageUrl, historyId: res.data.historyId };
    },
    onSuccess: async ({ analysis, imageUrl, historyId }) => {
      setHistoryId(historyId);
      setResult(analysis);
      setGeneratedImage(imageUrl);
      const me = await base44.auth.me();
      const res = await base44.entities.UserCredits.filter({ user_id: me.id }, { limit: 1 });
      setUserData(res.items[0] || { analysis_credits: 0, free_analyses_used: 0 });
    },
    onError: async (err) => {
      if (!err.response?.data?.needsPayment) return;
      setShowPaywall(true);
      // Refresh the counter: the server may know of free analyses used before
      const me = await base44.auth.me();
      const res = await base44.entities.UserCredits.filter({ user_id: me.id }, { limit: 1 });
      if (res.items[0]) setUserData(res.items[0]);
    },
  });

  const handleRefresh = useCallback(() => {
    handleReset();
    analyzeMutation.reset();
  }, [handleReset, analyzeMutation]);

  const { pullDistance, onTouchStart, onTouchMove, onTouchEnd } = usePullToRefresh(handleRefresh);

  const isAnalyzing = analyzeMutation.isPending;
  const canAnalyze = personImage && outfitImage && !isAnalyzing;

  const handleAnalyze = async () => {
    if (!canUseApp) {
      setShowPaywall(true);
      return;
    }
    analyzeMutation.mutate({ personImg: personImage, outfitImg: outfitImage });
  };

  return (
    <div
      className="min-h-screen pt-4 pb-32"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {pullDistance > 0 && (
        <div className="flex items-center justify-center overflow-hidden transition-all" style={{ height: pullDistance }}>
          <RefreshCw className="h-5 w-5 text-primary transition-transform" />
        </div>
      )}

      <AnimatePresence>{isAnalyzing && <AnalyzingOverlay />}</AnimatePresence>
      <AnimatePresence>{showPaywall && <Paywall onClose={() => setShowPaywall(false)} />}</AnimatePresence>

      <div className="mx-auto max-w-3xl px-5 lg:max-w-4xl">
        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-6 mb-7"
        >
          <span className="eyebrow mb-4">
            <Sparkles className="h-3 w-3 text-aurora-pink" />
            StyleMe AI
          </span>
          <h1 className="font-display text-[2rem] font-bold leading-[1.06] tracking-tight md:text-[2.7rem]">
            <span className="block">{t('doesThisOutfit')}</span>
            <span className="gradient-text">{t('suitYou')}</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {t('homeSubtitle')}
          </p>
        </motion.div>

        {/* Upload section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="surface p-5 md:p-6"
        >
          <div className="flex gap-4">
            <PhotoUploader
              type="person"
              imageUrl={personImage}
              onImageUploaded={setPersonImage}
              onClear={() => setPersonImage(null)}
            />
            <PhotoUploader
              type="outfit"
              imageUrl={outfitImage}
              onImageUploaded={setOutfitImage}
              onClear={() => setOutfitImage(null)}
            />
          </div>
        </motion.div>

        {/* Analyze button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            className="btn-aurora w-full justify-center disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            <Sparkles className="h-5 w-5" />
            {t('analyzeMyLook')}
          </button>

          {(!personImage || !outfitImage) && (
            <p className="text-xs text-center text-muted-foreground mt-3">
              {!personImage && !outfitImage ? t('uploadBothPhotos') : uxText(lang, personImage ? 'missingOutfit' : 'missingPerson')}
            </p>
          )}

          {analyzeMutation.isError && analyzeMutation.error.message !== 'quota_exceeded' && !analyzeMutation.error.response?.data?.needsPayment && (
            <AnalysisError error={analyzeMutation.error} onRetry={handleAnalyze} />
          )}

          {userData && (
            <div className="mt-4 flex justify-center">
              {paidCredits > 0 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/12 px-3.5 py-1.5 text-xs font-semibold text-foreground">
                  <span className="text-aurora-pink">⚡</span>
                  {paidCredits} {paidCredits > 1 ? t('creditsRemaining') : t('creditRemaining')}
                </span>
              ) : freeUsed < FREE_ANALYSES ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
                  {FREE_ANALYSES - freeUsed} {FREE_ANALYSES - freeUsed > 1 ? t('freeAnalysesRemaining') : t('freeAnalysisRemaining')}
                </span>
              ) : (
                <button
                  onClick={() => setShowPaywall(true)}
                  className="text-xs font-semibold text-primary underline underline-offset-4 hover:text-aurora-pink"
                >
                  {t('noMoreFreeAnalyses')} → {t('buyPack')}
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* Results */}
        <div ref={resultRef} className="scroll-mt-20">
          <AnimatePresence>
            {result && <ResultCard key={historyId || 'result-card'} recordId={historyId} result={result} generatedImage={generatedImage} personImage={personImage} outfitImage={outfitImage} onReset={handleReset} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}