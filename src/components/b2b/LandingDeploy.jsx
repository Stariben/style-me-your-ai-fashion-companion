const MODES = [
  ['Module à intégrer', 'Copiez le code fourni dans votre site : le widget s’affiche dans vos pages.'],
  ['Votre catalogue', 'Connectez Shopify, WooCommerce ou PrestaShop, ou importez vos produits par fichier CSV.'],
  ['Accès API', 'Pour vos équipes techniques, avec une clé propre à votre marque.'],
];

export default function LandingDeploy() {
  return (
    <section id="deploiement" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-20">
      <h2 className="font-display text-3xl font-bold md:text-4xl">Déploiement</h2>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">L’accès est ouvert sur invitation, après une démonstration et la validation de votre marque.</p>
      <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {MODES.map(([title, text]) => (
          <div key={title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]">
            <dt className="font-display text-lg font-semibold">{title}</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}