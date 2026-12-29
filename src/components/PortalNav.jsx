import { NavLink, Link } from 'react-router-dom';

const linkClass = ({ isActive }) => `text-sm font-semibold ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`;

export default function PortalNav() {
  return (
    <header className="border-b border-white/[0.07]">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-display text-lg font-bold">Style<span className="gradient-text">Me</span></Link>
        <nav className="mr-14 flex gap-5">
          <NavLink to="/brand" className={linkClass}>Espace marques</NavLink>
          <NavLink to="/account" className={linkClass}>Compte</NavLink>
        </nav>
      </div>
    </header>
  );
}