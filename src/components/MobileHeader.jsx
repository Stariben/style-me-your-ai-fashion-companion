import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useNavigation } from '@/lib/NavigationContext';
import useSwipeBack from '@/hooks/useSwipeBack';

export default function MobileHeader() {
  const navigate = useNavigate();
  const { canGoBack } = useNavigation();
  useSwipeBack();

  if (!canGoBack) return null;

  return (
    <div className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/70 backdrop-blur-xl">
      <div className="flex items-center px-4 py-2">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-foreground transition-colors hover:bg-white/10"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}