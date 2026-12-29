import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { brandAdmin } from '@/lib/brandAdmin';
import BrandSetupForm from '@/components/brand/BrandSetupForm';
import BrandConnectForm from '@/components/brand/BrandConnectForm';
import BrandCatalogStep from '@/components/brand/BrandCatalogStep';
import BrandKeysStep from '@/components/brand/BrandKeysStep';
import BrandJobsStep from '@/components/brand/BrandJobsStep';
import BrandDocs from '@/components/brand/BrandDocs';
import BrandWidgetStep from '@/components/brand/BrandWidgetStep';
import BrandAdminPanel from '@/components/brand/BrandAdminPanel';
import BrandInviteOnly from '@/components/brand/BrandInviteOnly';
import { base44 } from '@/api/base44Client';

export default function BrandDashboard() {
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ['brand'],
    queryFn: async () => {
      try { return await brandAdmin('get'); } catch (e) { return { brand: null }; }
    },
  });
  const { data: me } = useQuery({ queryKey: ['me'], queryFn: () => base44.auth.me() });
  const refresh = () => qc.invalidateQueries({ queryKey: ['brand'] });
  const brand = data?.brand;

  return (
    <div className="min-h-screen px-5 pb-32 pt-8">
      <div className="mx-auto max-w-4xl">
        <span className="eyebrow mb-4">B2B · API</span>
        <h1 className="font-display text-[30px] font-bold leading-[1.06] tracking-tight md:text-[38px]">
          Espace <span className="gradient-text">marques</span>
        </h1>
        <p className="mb-8 mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Proposez l'essayage virtuel de vos articles à vos propres clients.
        </p>

        {me?.role === 'admin' && (
          <div className="mb-10">
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Validation des marques (admin)</h2>
            <BrandAdminPanel />
          </div>
        )}

        {isLoading && <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-primary" />}
        {data?.invited === false && <BrandInviteOnly />}
        {!isLoading && !brand && !error && data?.invited !== false && <BrandSetupForm brand={null} onSaved={refresh} />}
        {brand && (
          <Tabs defaultValue="shop">
            <TabsList className="flex h-auto flex-wrap gap-1 rounded-2xl border border-white/[0.09] bg-white/[0.04] p-1.5">
              {[
                ['shop', '1. Boutique'],
                ['catalog', '2. Catalogue'],
                ['keys', '3. Clés API'],
                ['jobs', '4. Essayages'],
                ['widget', '5. Module site'],
                ['docs', 'Documentation'],
              ].map(([value, label]) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="rounded-xl px-3.5 py-2 text-[13px] font-semibold text-muted-foreground transition-colors data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/35 data-[state=active]:to-aurora-pink/20 data-[state=active]:text-white data-[state=active]:shadow-none"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="mt-6">
              <TabsContent value="shop" className="space-y-4">
                <BrandSetupForm brand={brand} onSaved={refresh} />
                <BrandConnectForm brand={brand} onDone={refresh} />
              </TabsContent>
              <TabsContent value="catalog"><BrandCatalogStep brand={brand} onSynced={refresh} /></TabsContent>
              <TabsContent value="keys"><BrandKeysStep brand={brand} usage={data.usage} onChange={refresh} /></TabsContent>
              <TabsContent value="jobs"><BrandJobsStep /></TabsContent>
              <TabsContent value="widget"><BrandWidgetStep brand={brand} onChange={refresh} /></TabsContent>
              <TabsContent value="docs"><BrandDocs /></TabsContent>
            </div>
          </Tabs>
        )}
      </div>
    </div>
  );
}