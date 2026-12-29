import { Eye, ShoppingBag, Gauge, Lock } from 'lucide-react';

const BENEFITS = [
  [Eye, 'Aider à se décider', 'Votre client visualise l’article sur lui avant d’acheter.'],
  [ShoppingBag, 'Rester chez vous', 'L’essayage se déroule sur votre site, à côté de vos produits.'],
  [Gauge, 'Maîtriser l’usage', 'Un quota mensuel par marque et une limite horaire par visiteur.'],
  [Lock, 'Un catalogue privé', 'Chaque marque ne voit et ne gère que son propre espace.'],
];

export default function LandingBenefits() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="surface-accent grid gap-10 p-8 md:grid-cols-2 md:p-12">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Ce que votre marque y gagne</h2>
        <ul className="space-y-7">
          {BENEFITS.map(([Icon, title, text]) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-aurora-pink" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}