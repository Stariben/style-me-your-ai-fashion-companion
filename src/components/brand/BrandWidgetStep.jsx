import { useMutation } from '@tanstack/react-query';
import { Code2, Copy, ExternalLink } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

export default function BrandWidgetStep({ brand, onChange }) {
  const toggle = useMutation({
    mutationFn: (action) => brandAdmin(action),
    onSuccess: onChange,
    onError: notifyError(toast),
  });
  const approved = brand.approval_status === 'approved';
  const url = `https://styleia.app/embed/${brand.widget_key}`;
  const code = `<iframe src="${url}" width="100%" height="900" style="border:0" title="Essayage virtuel"></iframe>`;

  const disable = () => {
    if (window.confirm('Le module cessera immédiatement de fonctionner sur votre site. Continuer ?')) toggle.mutate('disableWidget');
  };

  return (
    <div className="surface space-y-3 p-5">
      <p className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
        <Code2 className="h-4 w-4 text-aurora-pink" />
        Module pour votre site web
      </p>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Vos clients essaient vos articles sans créer de compte. Chaque essai est décompté de votre quota mensuel, avec 5 essais par heure et par visiteur.
      </p>
      {!approved && <p className="text-sm text-foreground">Disponible après validation de votre espace marque par un administrateur.</p>}
      {approved && !brand.widget_key && (
        <button onClick={() => toggle.mutate('enableWidget')} disabled={toggle.isPending} className="btn-aurora !rounded-xl !px-5 !py-2.5 !text-[14px] disabled:opacity-40">
          Activer le module
        </button>
      )}
      {approved && brand.widget_key && (
        <>
          <p className="text-xs text-muted-foreground">Collez ce code dans la page de votre site où l'essayage doit apparaître.</p>
          <code className="block break-all rounded-xl border border-primary/40 bg-primary/10 p-3 text-xs text-foreground">{code}</code>
          <div className="flex flex-wrap gap-3 pt-1">
            <button onClick={() => { navigator.clipboard.writeText(code); toast({ title: 'Code copié' }); }} className="login-aurora gap-2 !py-2.5 !text-[14px]">
              <Copy className="h-4 w-4" /> Copier le code
            </button>
            <a href={`/embed/${brand.widget_key}`} target="_blank" rel="noreferrer" className="login-aurora gap-2 !py-2.5 !text-[14px]">
              <ExternalLink className="h-4 w-4" /> Aperçu
            </a>
            <button onClick={disable} disabled={toggle.isPending} className="login-aurora !py-2.5 !text-[14px] disabled:opacity-40">Désactiver</button>
          </div>
        </>
      )}
    </div>
  );
}