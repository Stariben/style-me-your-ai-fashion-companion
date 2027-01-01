import { Link } from 'react-router-dom';

export default function EmbedMissingKey() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="surface w-full max-w-md space-y-4 p-8 text-center">
        <h1 className="font-display text-xl font-bold">Essayage virtuel</h1>
        <p className="text-sm text-muted-foreground">
          L’essayage s’ouvre depuis la boutique d’une marque partenaire. Ce lien ne précise aucune marque.
        </p>
        <Link to="/" className="login-aurora text-sm">Retour à l’accueil</Link>
      </div>
    </main>
  );
}