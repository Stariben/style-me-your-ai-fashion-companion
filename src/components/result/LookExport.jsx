import { useEffect, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import useSignedUrl from '@/hooks/useSignedUrl';
import { useLang } from '@/lib/i18n';
import { legalText } from '@/lib/legalTexts';
import { uxText } from '@/lib/uxTexts';
import { makeLookFile, downloadFile } from '@/lib/lookImage';

export default function LookExport({ image }) {
  const { lang } = useLang();
  const url = useSignedUrl(image);
  const [file, setFile] = useState(null);
  const [failed, setFailed] = useState(false);

  // Prepared ahead of the tap: the share sheet must open directly from the user gesture.
  useEffect(() => {
    setFile(null);
    setFailed(false);
    if (!url) return;
    let cancelled = false;
    makeLookFile(url, legalText(lang, 'aiLabel'))
      .then((f) => { if (!cancelled) setFile(f); })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [url, lang]);

  const share = async () => {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch(() => {});
    } else {
      downloadFile(file);
    }
  };

  if (failed) return <p className="text-xs text-destructive text-center">{uxText(lang, 'downloadError')}</p>;

  return (
    <div className="grid grid-cols-2 gap-2">
      <button onClick={() => downloadFile(file)} disabled={!file} className="btn-aurora !gap-2 !rounded-xl !px-3 !py-3 !text-sm disabled:opacity-50">
        <Download className="h-4 w-4" />
        {uxText(lang, 'download')}
      </button>
      <button onClick={share} disabled={!file} className="login-aurora gap-2 !px-3 text-sm disabled:opacity-50">
        <Share2 className="h-4 w-4" />
        {uxText(lang, 'share')}
      </button>
    </div>
  );
}