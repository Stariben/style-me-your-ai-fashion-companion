import { useQuery } from '@tanstack/react-query';
import { brandAdmin } from '@/lib/brandAdmin';

const LABEL = { done: 'Terminé', processing: 'En cours', failed: 'Échec' };

export default function BrandJobsStep() {
  const { data, isLoading } = useQuery({ queryKey: ['brandJobs'], queryFn: () => brandAdmin('jobs') });
  const jobs = data?.jobs || [];

  if (isLoading) return <div className="mx-auto h-6 w-6 animate-spin rounded-full border-4 border-white/10 border-t-primary" />;
  if (!jobs.length) {
    return <p className="surface p-5 text-sm text-muted-foreground">Aucun essayage pour l'instant. Ils apparaîtront ici dès le premier appel à l'API.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {jobs.map((j) => (
        <div key={j.id} className="surface overflow-hidden">
          {j.url ? (
            <img src={j.url} alt={j.product_title} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          ) : (
            <div className="flex aspect-[3/4] items-center justify-center px-2 text-center text-xs text-muted-foreground">
              {j.expired ? 'Image expirée' : LABEL[j.status] || j.status}
            </div>
          )}
          <div className="p-2.5">
            <p className="truncate text-xs font-semibold text-foreground">{j.product_title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{LABEL[j.status] || j.status} · {new Date(j.created_date).toLocaleDateString('fr-FR')}</p>
          </div>
        </div>
      ))}
    </div>
  );
}