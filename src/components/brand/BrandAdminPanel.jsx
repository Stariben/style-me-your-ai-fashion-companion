import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';
import BrandInvites from '@/components/brand/BrandInvites';

const LABELS = { pending: 'En attente', approved: 'Validée', rejected: 'Refusée' };
const TONES = {
  pending: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  approved: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  rejected: 'border-destructive/30 bg-destructive/10 text-destructive',
};

export default function BrandAdminPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['brandAdminList'], queryFn: () => brandAdmin('adminList') });
  const setStatus = useMutation({
    mutationFn: ({ brandId, status }) => brandAdmin('adminSetApproval', { brandId, status }),
    onSuccess: () => { toast({ title: 'Statut mis à jour' }); qc.invalidateQueries({ queryKey: ['brandAdminList'] }); },
    onError: notifyError(toast),
  });

  if (isLoading) return <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-primary" />;
  const brands = data?.brands || [];

  return (
    <div className="space-y-2.5">
      <BrandInvites invites={data?.invites || []} />
      {brands.length === 0 && <p className="surface p-5 text-sm text-muted-foreground">Aucune marque pour le moment.</p>}
      {brands.map((b) => (
        <div key={b.id} className="surface flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 font-display text-[15px] font-semibold text-foreground">
              {b.name}
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${TONES[b.approval_status] || TONES.pending}`}>
                {LABELS[b.approval_status]}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {b.shop_domain || 'Boutique non connectée'} · {b.product_count} articles{b.has_key ? ' · clé active' : ''}
            </p>
          </div>
          <div className="flex gap-2">
            {b.approval_status !== 'approved' && (
              <button onClick={() => setStatus.mutate({ brandId: b.id, status: 'approved' })} disabled={setStatus.isPending} className="btn-aurora !rounded-xl !px-4 !py-2 !text-[13px] disabled:opacity-40">Valider</button>
            )}
            {b.approval_status !== 'rejected' && (
              <button onClick={() => setStatus.mutate({ brandId: b.id, status: 'rejected' })} disabled={setStatus.isPending} className="login-aurora !px-4 !py-2 !text-[13px] disabled:opacity-40">
                {b.approval_status === 'approved' ? 'Révoquer' : 'Refuser'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}