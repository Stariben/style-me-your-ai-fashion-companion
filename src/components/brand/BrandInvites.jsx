import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

export default function BrandInvites({ invites }) {
  const qc = useQueryClient();
  const [email, setEmail] = useState('');
  const refresh = () => qc.invalidateQueries({ queryKey: ['brandAdminList'] });

  const invite = useMutation({
    mutationFn: () => brandAdmin('adminInvite', { email }),
    onSuccess: ({ emailSent }) => {
      toast({ title: emailSent ? 'Invitation envoyée' : "Invitation enregistrée, mais l'email n'est pas parti : envoyez-lui le lien styleia.app/brand" });
      setEmail('');
      refresh();
    },
    onError: notifyError(toast),
  });
  const remove = useMutation({
    mutationFn: (inviteId) => brandAdmin('adminRemoveInvite', { inviteId }),
    onSuccess: refresh,
    onError: notifyError(toast),
  });

  const confirmRemove = (i) => {
    if (window.confirm(`Retirer l'accès de ${i.email} ? Sa clé API et son module de site cesseront de fonctionner.`)) remove.mutate(i.id);
  };

  return (
    <div className="surface space-y-3 p-4">
      <form onSubmit={(e) => { e.preventDefault(); invite.mutate(); }} className="flex flex-wrap gap-2">
        <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@marque.com" aria-label="Email de la marque à inviter" className="min-w-[200px] flex-1" />
        <button type="submit" disabled={invite.isPending} className="btn-aurora !rounded-xl !px-4 !py-2 !text-[13px] disabled:opacity-40">Inviter</button>
      </form>
      {invites.map((i) => (
        <div key={i.id} className="flex items-center justify-between gap-3 text-sm text-foreground">
          <span className="min-w-0 truncate">{i.email}</span>
          <button onClick={() => confirmRemove(i)} disabled={remove.isPending} aria-label={`Retirer ${i.email}`} className="p-1 text-muted-foreground hover:text-destructive disabled:opacity-40">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}