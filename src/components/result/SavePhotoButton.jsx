import { useEffect, useState } from 'react';
import { UserCheck, UserPlus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { toast } from '@/components/ui/use-toast';
import { useLang } from '@/lib/i18n';
import { uxText } from '@/lib/uxTexts';

export default function SavePhotoButton({ personImage }) {
  const { lang } = useLang();
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    base44.auth.me().then((me) => setSaved(me.saved_person_photo || ''));
  }, []);

  const isSaved = saved === personImage;

  const toggle = async () => {
    setBusy(true);
    const next = isSaved ? '' : personImage;
    try {
      await base44.auth.updateMe({ saved_person_photo: next });
      setSaved(next);
    } catch {
      toast({ title: uxText(lang, 'saveError'), variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const Icon = isSaved ? UserCheck : UserPlus;

  return (
    <button onClick={toggle} disabled={busy || saved === null} className="login-aurora w-full gap-2 text-sm disabled:opacity-50">
      <Icon className="h-4 w-4" />
      {uxText(lang, isSaved ? 'photoSaved' : 'savePhoto')}
    </button>
  );
}