import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';
import ShopifyHelp from '@/components/brand/ShopifyHelp';
import { PLATFORMS } from '@/components/brand/platforms';

const FIELD = 'h-11 rounded-xl border-white/12 bg-white/[0.04] text-[15px] focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30';

export default function ShopConnectForm({ brand, platform, onDone }) {
  const current = brand.platform === platform;
  const [form, setForm] = useState({
    shopDomain: current ? brand.shop_domain : '',
    storeUrl: current ? brand.store_url : '',
    currency: 'EUR',
  });
  const connect = useMutation({
    mutationFn: () => brandAdmin('connect', { platform, ...form }),
    onSuccess: () => {
      setForm((f) => ({ ...f, clientSecret: '', apiKey: '' }));
      toast({ title: 'Boutique connectée, catalogue importé' });
      onDone();
    },
    onError: notifyError(toast),
  });
  const { fields, help } = PLATFORMS[platform];
  const connected = current && brand.shop_connected;

  return (
    <form onSubmit={(e) => { e.preventDefault(); connect.mutate(); }} className="space-y-4">
      {fields.map((f) => (
        <div key={f.key} className="space-y-2">
          <Label htmlFor={f.key} className="text-[13px] text-muted-foreground">{f.label}</Label>
          <Input
            id={f.key}
            className={FIELD}
            type={f.secret ? 'password' : 'text'}
            autoComplete="off"
            placeholder={f.secret && connected ? '•••••••• (saisir pour remplacer)' : f.placeholder}
            value={form[f.key] || ''}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            required={f.required}
          />
        </div>
      ))}
      {platform === 'shopify' ? <ShopifyHelp /> : <p className="text-xs leading-relaxed text-muted-foreground">{help}</p>}
      <button type="submit" disabled={connect.isPending} className="btn-aurora w-full !rounded-xl !py-3 !text-[15px] disabled:opacity-40">
        {connect.isPending ? 'Connexion et import...' : connected ? 'Reconnecter et synchroniser' : 'Connecter ma boutique'}
      </button>
    </form>
  );
}