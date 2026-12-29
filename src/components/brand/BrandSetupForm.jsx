import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

const FIELD = 'h-11 rounded-xl border-white/12 bg-white/[0.04] text-[15px] focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30';

export default function BrandSetupForm({ brand, onSaved }) {
  const [name, setName] = useState(brand?.name || '');
  const [days, setDays] = useState(brand?.retention_days || 30);
  const save = useMutation({
    mutationFn: () => brandAdmin('save', { name, retentionDays: Number(days) }),
    onSuccess: () => { toast({ title: 'Enregistré' }); onSaved(); },
    onError: notifyError(toast),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="surface space-y-4 p-5 md:p-6">
      <div className="space-y-2">
        <Label htmlFor="brand-name" className="text-[13px] text-muted-foreground">Nom de la marque</Label>
        <Input id="brand-name" className={FIELD} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="brand-days" className="text-[13px] text-muted-foreground">Conservation des résultats (jours)</Label>
        <Input id="brand-days" className={FIELD} type="number" min={1} max={365} value={days} onChange={(e) => setDays(e.target.value)} />
        <p className="text-xs text-muted-foreground">Passé ce délai, les images générées ne sont plus accessibles.</p>
      </div>
      <button type="submit" disabled={save.isPending || !name.trim()} className="btn-aurora w-full !rounded-xl !py-3 !text-[15px] disabled:opacity-40">
        {brand ? 'Enregistrer' : 'Créer mon espace marque'}
      </button>
    </form>
  );
}