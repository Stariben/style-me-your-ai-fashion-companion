import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

const LABELS = { pending: 'En attente', approved: 'Validée', rejected: 'Refusée' };

export default function BrandAdminPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['brandAdminList'], queryFn: () => brandAdmin('adminList') });
  const setStatus = useMutation({
    mutationFn: ({ brandId, status }) => brandAdmin('adminSetApproval', { brandId, status }),
    onSuccess: () => { toast({ title: 'Statut mis à jour' }); qc.invalidateQueries({ queryKey: ['brandAdminList'] }); },
    onError: notifyError(toast),
  });

  if (isLoading) return <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin mx-auto" />;
  const brands = data?.brands || [];

  return (
    <div className="space-y-3">
      {brands.length === 0 && <p className="text-sm text-muted-foreground">Aucune marque pour le moment.</p>}
      {brands.map((b) => (
        <div key={b.id} className="glass rounded-2xl p-4 bg-card/60 flex flex-wrap items-center gap-3 justify-between">
          <div>
            <p className="font-bold">{b.name}</p>
            <p className="text-xs text-muted-foreground">
              {b.shop_domain || 'Boutique non connectée'} · {b.product_count} articles · {LABELS[b.approval_status]}{b.has_key ? ' · clé active' : ''}
            </p>
          </div>
          <div className="flex gap-2">
            {b.approval_status !== 'approved' && (
              <button onClick={() => setStatus.mutate({ brandId: b.id, status: 'approved' })} disabled={setStatus.isPending} className="btn-aurora !py-2 !px-4 !text-sm disabled:opacity-40">Valider</button>
            )}
            {b.approval_status !== 'rejected' && (
              <button onClick={() => setStatus.mutate({ brandId: b.id, status: 'rejected' })} disabled={setStatus.isPending} className="login-aurora !py-2 !px-4 !text-sm disabled:opacity-40">
                {b.approval_status === 'approved' ? 'Révoquer' : 'Refuser'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}