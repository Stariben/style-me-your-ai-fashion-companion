import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function BrandInviteOnly() {
  return (
    <div className="surface space-y-3 p-6 text-center">
      <Lock className="mx-auto h-6 w-6 text-aurora-pink" />
      <p className="font-display text-[15px] font-semibold text-foreground">Accès sur invitation</p>
      <p className="text-sm text-muted-foreground">L'Espace marques est réservé aux marques invitées.</p>
      <Link to="/contact" className="login-aurora !py-2.5 !text-[14px]">Nous contacter</Link>
    </div>
  );
}