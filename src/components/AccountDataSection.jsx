import { useState } from 'react';
import { Download, Trash2, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/i18n';
import { accountText } from '@/lib/accountDataTexts';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function AccountDataSection() {
  const { lang } = useLang();
  const x = accountText(lang);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await base44.functions.invoke('accountData', { action: 'export' });
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'styleme-data.json';
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      alert(x.exportErr);
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await base44.functions.invoke('accountData', { action: 'delete' });
      base44.auth.logout('/');
    } catch {
      alert(x.delErr);
      setDeleting(false);
    }
  };

  return (
    <div className="mt-4 space-y-3">
      <button
        onClick={handleExport}
        disabled={exporting}
        className="surface flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.06] disabled:opacity-60"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
          <Download className="h-4 w-4 text-muted-foreground" />
        </span>
        <span className="flex-1 text-sm font-semibold text-foreground">{exporting ? x.exporting : x.exportBtn}</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
      </button>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button className="flex w-full items-center gap-3 rounded-2xl border border-destructive/25 bg-destructive/[0.07] px-4 py-3.5 text-left transition-colors hover:bg-destructive/[0.12]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-destructive/25 bg-destructive/10">
              <Trash2 className="h-4 w-4 text-destructive" />
            </span>
            <span className="flex-1 text-sm font-semibold text-destructive">{x.del}</span>
            <ChevronRight className="h-4 w-4 text-destructive/40" />
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="mx-4 rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{x.delTitle}</AlertDialogTitle>
            <AlertDialogDescription>{x.delDesc}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{x.cancel}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? x.deleting : x.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}