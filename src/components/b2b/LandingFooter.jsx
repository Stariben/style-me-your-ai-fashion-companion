import { Link } from 'react-router-dom';

const LINKS = [
  ['/contact', 'Contact'],
  ['/privacy', 'Confidentialité'],
  ['/terms', 'Conditions'],
  ['/legal', 'Mentions légales'],
];

export default function LandingFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10">
      <div className="rule-glow mb-6" />
      <div className="flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} StyleMe</p>
        <nav className="flex flex-wrap gap-5">
          {LINKS.map(([to, label]) => <Link key={to} to={to} className="hover:text-foreground">{label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}