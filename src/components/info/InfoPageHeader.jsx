import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function InfoPageHeader({ icon: Icon, title }) {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-foreground transition-colors hover:bg-white/10"
          aria-label="Retour"
        >
          <ChevronLeft className="h-[18px] w-[18px]" />
        </button>
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-4 w-4 text-aurora-pink" />}
          <span className="font-display text-[13px] font-semibold tracking-wide text-foreground">{title}</span>
        </div>
      </div>
    </div>
  );
}