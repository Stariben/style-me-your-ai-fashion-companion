import { AlertCircle } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { uxText } from '@/lib/uxTexts';

export default function AnalysisError({ error, onRetry }) {
  const { lang } = useLang();
  const invalidPhotos = error?.response?.status === 422;
  const dailyLimit = error?.response?.data?.dailyLimit;
  const messageKey = dailyLimit ? 'errorDailyLimit' : invalidPhotos ? 'errorPhotos' : 'errorGeneric';
  return (
    <div role="alert" className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-center">
      <p className="flex items-center gap-2 text-sm">
        <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
        {uxText(lang, messageKey)}
      </p>
      <button onClick={onRetry} className="login-aurora text-sm">{uxText(lang, 'retry')}</button>
    </div>
  );
}