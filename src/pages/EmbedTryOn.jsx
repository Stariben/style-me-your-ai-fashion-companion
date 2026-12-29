import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { widgetTexts as t } from '@/lib/widgetTexts';
import EmbedPhoto from '@/components/embed/EmbedPhoto';
import EmbedProducts from '@/components/embed/EmbedProducts';

export default function EmbedTryOn() {
  const { widgetKey } = useParams();
  const [shop, setShop] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [productId, setProductId] = useState(null);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const call = async (payload) => (await base44.functions.invoke('widget', { key: widgetKey, ...payload })).data;

  const load = async (cursor) => {
    try {
      const data = await call({ action: 'products', cursor });
      setShop((s) => ({ ...data, products: cursor ? [...s.products, ...data.products] : data.products }));
    } catch {
      setError('unavailable');
    }
  };

  useEffect(() => { load(); }, [widgetKey]);

  const tryOn = async () => {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const { resultUrl } = await call({ action: 'tryon', productId, photo, consent });
      setResult({ url: resultUrl, product: shop.products.find((p) => p.id === productId) });
    } catch (e) {
      const code = e?.response?.data?.error;
      setError(t[code] ? code : 'failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="aurora min-h-screen px-4 py-5">
      <div className="mx-auto max-w-xl space-y-5">
        <h1 className="font-display text-xl font-bold">{t.title}{shop && <span className="gradient-text"> · {shop.brand}</span>}</h1>
        {!shop && !error && <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-primary" />}
        {shop && (
          <>
            <EmbedPhoto photo={photo} onPhoto={setPhoto} onError={setError} />
            <EmbedProducts products={shop.products} selectedId={productId} onSelect={setProductId} onMore={shop.next_cursor ? () => load(shop.next_cursor) : null} />
            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
              <span>{t.consent} <a href="/privacy" target="_blank" rel="noreferrer" className="underline">{t.privacy}</a></span>
            </label>
            <button onClick={tryOn} disabled={!photo || !productId || !consent || busy} className="btn-aurora w-full disabled:opacity-40">
              {busy ? t.generating : t.tryOn}
            </button>
          </>
        )}
        {error && <p role="alert" className="text-center text-sm text-aurora-pink">{t[error]}</p>}
        {result && (
          <figure className="surface-accent space-y-3 p-3">
            <div className="relative">
              <img src={result.url} alt={result.product.title} className="w-full rounded-xl" />
              <span className="glass absolute left-2 top-2 rounded-full px-3 py-1 text-xs font-semibold">{t.ai}</span>
            </div>
            <a href={result.product.purchase_url} target="_blank" rel="noreferrer" className="login-aurora w-full">{t.buy}</a>
          </figure>
        )}
      </div>
    </main>
  );
}