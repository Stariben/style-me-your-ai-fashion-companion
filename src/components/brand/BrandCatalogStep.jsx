import { useMutation, useQuery } from '@tanstack/react-query';
import { RefreshCw, PackageOpen } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

const STATUS = {
  idle: 'Non synchronisé',
  syncing: 'Synchronisation en cours...',
  ok: 'Catalogue à jour',
  empty: 'Catalogue vide : aucun article actif avec photo',
  error: 'Erreur de synchronisation',
};

export default function BrandCatalogStep({ brand, onSynced }) {
  const { data } = useQuery({
    queryKey: ['brandProducts', brand.last_synced_at],
    queryFn: () => brandAdmin('products'),
    enabled: brand.shop_connected,
  });
  const sync = useMutation({
    mutationFn: () => brandAdmin('sync'),
    onSuccess: onSynced,
    onError: notifyError(toast),
  });

  if (!brand.shop_connected) {
    return (
      <p className="surface flex items-center gap-3 p-5 text-sm text-muted-foreground">
        <PackageOpen className="h-4 w-4 shrink-0 text-aurora-pink" />
        Connectez d'abord votre boutique (étape 1).
      </p>
    );
  }
  const products = data?.products || [];

  return (
    <div className="space-y-4">
      <div className="surface flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="font-display text-[15px] font-semibold text-foreground">{STATUS[sync.isPending ? 'syncing' : brand.sync_status] || STATUS.idle}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {brand.product_count} article(s){brand.last_synced_at ? ` · dernière synchro ${new Date(brand.last_synced_at).toLocaleString('fr-FR')}` : ''}
          </p>
          {brand.sync_error && <p className="mt-1 text-xs text-destructive">{brand.sync_error}</p>}
        </div>
        {brand.platform === 'csv' ? (
          <p className="text-xs text-muted-foreground">Pour mettre à jour, importez un nouveau fichier à l'étape 1.</p>
        ) : (
          <button onClick={() => sync.mutate()} disabled={sync.isPending} className="login-aurora flex items-center gap-2 !py-2.5 !text-sm disabled:opacity-40">
            <RefreshCw className={`h-4 w-4 ${sync.isPending ? 'animate-spin' : ''}`} /> Synchroniser
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {products.map((p) => (
          <a key={p.id} href={p.product_url} target="_blank" rel="noreferrer" className="surface surface-hover block overflow-hidden">
            <img src={p.image_url} alt={p.title} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="p-2.5">
              <p className="truncate text-xs font-semibold text-foreground">{p.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{p.price} {p.currency}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}