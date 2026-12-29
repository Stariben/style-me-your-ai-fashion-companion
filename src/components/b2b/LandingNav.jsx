import { Link } from 'react-router-dom';

export default function LandingNav() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <Link to="/" className="flex items-center gap-2.5">
        <img src="/icons/icon-192.png" alt="" className="h-9 w-9 rounded-[11px] ring-1 ring-white/20" />
        <span className="font-display text-lg font-bold">Style<span className="gradient-text">Me</span></span>
      </Link>
      <nav className="flex items-center gap-2 md:gap-6">
        <a href="#fonctionnement" className="hidden text-sm text-muted-foreground hover:text-foreground md:block">Fonctionnement</a>
        <a href="#deploiement" className="hidden text-sm text-muted-foreground hover:text-foreground md:block">Déploiement</a>
        <Link to="/login?returnTo=%2Fbrand" className="text-sm font-semibold text-muted-foreground hover:text-foreground">Connexion</Link>
        <a href="#demo" className="login-aurora !px-4 !py-2 text-sm">Démo</a>
      </nav>
    </header>
  );
}