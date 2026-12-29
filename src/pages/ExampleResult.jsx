import { base44 } from '@/api/base44Client';
import InfoPageHeader from '@/components/info/InfoPageHeader';
import ResultCard from '@/components/ResultCard';
import { useLang } from '@/lib/i18n';
import { uxText } from '@/lib/uxTexts';
import { exampleResult, EXAMPLE_IMAGES } from '@/lib/exampleResult';

export default function ExampleResult() {
  const { lang } = useLang();

  const start = async () => {
    if (await base44.auth.isAuthenticated()) window.location.href = '/analyze';
    else base44.auth.redirectToLogin('/analyze');
  };

  return (
    <div className="min-h-screen pb-32">
      <InfoPageHeader title={uxText(lang, 'exampleTitle')} />
      <div className="mx-auto max-w-3xl">
        <p className="mt-5 px-6 text-center text-sm text-muted-foreground">{uxText(lang, 'exampleNote')}</p>
        <ResultCard
          demo
          result={exampleResult(lang)}
          personImage={EXAMPLE_IMAGES.person}
          outfitImage={EXAMPLE_IMAGES.outfit}
          generatedImage={EXAMPLE_IMAGES.generated}
        />
        <div className="px-6">
          <button onClick={start} className="btn-aurora w-full">{uxText(lang, 'tryMine')}</button>
        </div>
      </div>
    </div>
  );
}