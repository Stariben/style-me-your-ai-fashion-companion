import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

const FIELD = 'h-11 rounded-xl border-white/12 bg-white/[0.04] text-[15px] focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30';

export default function BrandConnectForm({ brand, onDone }) {
  const [shopDomain, setShopDomain] = useState(brand.shop_domain || '');
  const [storeUrl, setStoreUrl] = useState(brand.store_url || '');
  const [token, setToken] = useState('');
  const connect = useMutation({
    mutationFn: () => brandAdmin('connect', { shopDomain, storeUrl, token }),
    onSuccess: () => { setToken(''); toast({ title: 'Boutique connectée, catalogue importé' }); onDone(); },
    onError: notifyError(toast),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); connect.mutate(); }} className="surface space-y-4 p-5 md:p-6">
      <div className="flex items-center justify-between">
        <p className="font-display text-[15px] font-semibold text-foreground">Boutique Shopify</p>
        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
          brand.shop_connected ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-white/12 bg-white/[0.05] text-muted-foreground'
        }`}>
          {brand.shop_connected ? 'Connectée' : 'Non connectée'}
        </span>
      </div>
      <div className="space-y-2">
        <Label htmlFor="shop-domain" className="text-[13px] text-muted-foreground">Domaine Shopify</Label>
        <Input id="shop-domain" className={FIELD} placeholder="maboutique.myshopify.com" value={shopDomain} onChange={(e) => setShopDomain(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="store-url" className="text-[13px] text-muted-foreground">Adresse publique du site (optionnel)</Label>
        <Input id="store-url" className={FIELD} placeholder="https://www.mamarque.com" value={storeUrl} onChange={(e) => setStoreUrl(e.target.value)} />
        <p className="text-xs text-muted-foreground">Utilisée pour les liens d'achat vers vos fiches produit.</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="shop-token" className="text-[13px] text-muted-foreground">Jeton Admin API</Label>
        <Input id="shop-token" className={FIELD} type="password" autoComplete="off" placeholder={brand.shop_connected ? '•••••••• (saisir pour remplacer)' : 'shpat_...'} value={token} onChange={(e) => setToken(e.target.value)} required />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Dans Shopify : Paramètres, Applications, Développer des applications. Créez une application avec le droit « read_products », installez-la, puis copiez le jeton. Il est stocké côté serveur uniquement.
        </p>
      </div>
      <button type="submit" disabled={connect.isPending} className="btn-aurora w-full !rounded-xl !py-3 !text-[15px] disabled:opacity-40">
        {connect.isPending ? 'Connexion et import...' : brand.shop_connected ? 'Reconnecter et synchroniser' : 'Connecter ma boutique'}
      </button>
    </form>
  );
}