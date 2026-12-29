const STEPS = [
  ['Choisir un article', 'Depuis votre site, votre client ouvre le widget et sélectionne un produit de votre catalogue.'],
  ['Ajouter sa photo', 'Il envoie une photo de lui. Aucun compte Style Me n’est nécessaire.'],
  ['Se voir avec', 'Une image générée par IA lui montre l’article porté, puis il peut rejoindre la fiche produit.'],
];

export default function LandingSteps() {
  return (
    <section id="fonctionnement" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-20">
      <h2 className="font-display max-w-xl text-3xl font-bold md:text-4xl">Trois gestes pour votre client</h2>
      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="border-t border-white/10 pt-6">
            <span className="font-display gradient-text text-4xl font-bold">0{i + 1}</span>
            <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}