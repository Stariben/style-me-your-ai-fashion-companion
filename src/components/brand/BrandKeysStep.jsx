import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Copy, KeyRound, ShieldAlert, ShieldCheck } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

export default function BrandKeysStep({ brand, usage, onChange }) {
  const [newKey, setNewKey] = useState(null);
  const rotate = useMutation({
    mutationFn: () => brandAdmin('rotateKey'),
    onSuccess: (d) => { setNewKey(d.apiKey); onChange(); },
    onError: notifyError(toast),
  });
  const revoke = useMutation({
    mutationFn: () => brandAdmin('revokeKey'),
    onSuccess: () => { setNewKey(null); toast({ title: 'Clé révoquée' }); onChange(); },
    onError: notifyError(toast),
  });
  const onRotate = () => {
    if (brand.has_key && !window.confirm('L\'ancienne clé cessera immédiatement de fonctionner. Continuer ?')) return;
    rotate.mutate();
  };
  const pct = Math.min(100, Math.round((usage.used / Math.max(1, usage.quota)) * 100));

  if (brand.approval_status !== 'approved') {
    const rejected = brand.approval_status === 'rejected';
    return (
      <div className={`surface space-y-2 p-5 ${rejected ? 'border-destructive/30' : ''}`}>
        <p className={`flex items-center gap-2 font-display text-[15px] font-semibold ${rejected ? 'text-destructive' : 'text-foreground'}`}>
          {rejected ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4 text-aurora-pink" />}
          {rejected ? 'Demande refusée' : 'Validation en attente'}
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {rejected
            ? 'Votre accès à l\'API n\'a pas été accordé. Contactez-nous pour plus d\'informations.'
            : 'Un administrateur doit valider votre espace marque avant que vous puissiez générer une clé API. Vous pourrez la créer ici dès que ce sera fait.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="surface space-y-3 p-5">
        <p className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <KeyRound className="h-4 w-4 text-aurora-pink" />
          Clé API
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {brand.has_key ? `Clé active : ${brand.api_key_prefix}••••••••` : 'Aucune clé active.'} Utilisez-la uniquement depuis le serveur de votre site, jamais dans le navigateur.
        </p>
        {newKey && (
          <div className="rounded-xl border border-primary/40 bg-primary/10 p-3">
            <p className="mb-2 text-xs text-muted-foreground">Copiez-la maintenant : elle ne sera plus affichée.</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 break-all text-xs text-foreground">{newKey}</code>
              <button onClick={() => { navigator.clipboard.writeText(newKey); toast({ title: 'Copiée' }); }} aria-label="Copier la clé" className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]">
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
        <div className="flex flex-wrap gap-3 pt-1">
          <button onClick={onRotate} disabled={rotate.isPending} className="btn-aurora !rounded-xl !py-2.5 !px-5 !text-[14px] disabled:opacity-40">
            {brand.has_key ? 'Renouveler la clé' : 'Générer une clé'}
          </button>
          {brand.has_key && (
            <button onClick={() => revoke.mutate()} disabled={revoke.isPending} className="login-aurora !py-2.5 !text-[14px] disabled:opacity-40">Révoquer</button>
          )}
        </div>
      </div>
      <div className="surface p-5">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[15px] font-semibold text-foreground">Quota du mois</p>
          <p className="text-xs text-muted-foreground">{usage.used} / {usage.quota} essayages</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.08]">
          <div className="h-full rounded-full bg-gradient-to-r from-primary to-aurora-pink" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}