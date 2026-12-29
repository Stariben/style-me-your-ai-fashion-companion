import WidgetPreview from '@/components/b2b/WidgetPreview';

export default function LandingHero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
      <div className="aurora-rise">
        <span className="eyebrow mb-6">Pour les marques de mode</span>
        <h1 className="font-display text-[40px] font-bold leading-[1.04] md:text-[62px]">
          L'essayage virtuel, <span className="gradient-text">dans votre boutique.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          En ligne, vos clients hésitent faute de se voir porter l'article. Notre widget leur montre le résultat sur leur propre photo, sans créer de compte.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#demo" className="btn-aurora">Demander une démo</a>
          <a href="#fonctionnement" className="login-aurora">Voir comment ça marche</a>
        </div>
      </div>
      <WidgetPreview />
    </section>
  );
}