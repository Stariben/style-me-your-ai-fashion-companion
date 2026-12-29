import { Camera } from 'lucide-react';
import { widgetTexts as t, resizePhoto } from '@/lib/widgetTexts';

export default function EmbedPhoto({ photo, onPhoto, onError }) {
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      onPhoto(await resizePhoto(file));
    } catch {
      onError('bad_image');
    }
  };

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold">{t.photo}</h2>
      <label className="surface flex cursor-pointer flex-col items-center gap-2 p-4">
        {photo ? <img src={photo} alt="" className="max-h-64 rounded-xl" /> : <Camera className="h-8 w-8 text-aurora-pink" />}
        {photo && <span className="text-xs text-muted-foreground">{t.changePhoto}</span>}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} />
      </label>
    </section>
  );
}