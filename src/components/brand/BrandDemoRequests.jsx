import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function BrandDemoRequests() {
  const qc = useQueryClient();
  const { data, isLoading, error, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['demoRequests'],
    queryFn: ({ pageParam }) => base44.entities.DemoRequest.filter({}, { sort: '-created_date', limit: 20, cursor: pageParam }),
    initialPageParam: undefined,
    getNextPageParam: (page) => (page.has_more ? page.next_cursor : undefined),
  });
  const items = data?.pages.flatMap((p) => p.items) ?? [];

  const remove = async (item) => {
    if (!window.confirm(`Supprimer la demande de ${item.brand_name} ?`)) return;
    await base44.entities.DemoRequest.delete(item.id);
    qc.invalidateQueries({ queryKey: ['demoRequests'] });
  };

  if (isLoading) return <p className="text-sm text-muted-foreground">Chargement…</p>;
  if (error) return <p className="text-sm text-destructive">Impossible de charger les demandes.</p>;
  if (!items.length) return <p className="surface p-5 text-sm text-muted-foreground">Aucune demande pour le moment.</p>;

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <article key={item.id} className="surface flex items-start gap-3 p-4 text-sm">
          <div className="min-w-0 flex-1 break-words">
            <p className="font-semibold">{item.brand_name} · {item.contact_name}</p>
            <a href={`mailto:${item.email}`} className="text-primary underline">{item.email}</a>
            <p className="text-xs text-muted-foreground">
              {new Date(item.created_date).toLocaleDateString('fr-FR')} · {{ shopify: 'Shopify', woocommerce: 'WooCommerce', prestashop: 'PrestaShop' }[item.platform] || 'Autre'} {item.website}
            </p>
            {item.message && <p className="mt-2 text-muted-foreground">{item.message}</p>}
          </div>
          <button onClick={() => remove(item)} aria-label="Supprimer" className="p-2 text-muted-foreground hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </article>
      ))}
      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="login-aurora text-sm">Voir plus</button>
      )}
    </div>
  );
}