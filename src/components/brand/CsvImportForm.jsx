import { useMutation } from '@tanstack/react-query';
import { Download, Upload } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { brandAdmin, notifyError } from '@/lib/brandAdmin';

const TEMPLATE = '\uFEFFid;titre;image;prix;devise;lien;disponible\nROBE-01;Robe d’été;https://www.mamarque.com/images/robe.jpg;49,90;EUR;https://www.mamarque.com/robe;oui\n';

// Excel often saves CSV files in Windows-1252 rather than UTF-8
async function readCsv(file) {
  const bytes = await file.arrayBuffer();
  const text = new TextDecoder('utf-8').decode(bytes);
  return text.includes('\uFFFD') ? new TextDecoder('windows-1252').decode(bytes) : text;
}

export default function CsvImportForm({ onDone }) {
  const upload = useMutation({
    mutationFn: async (file) => {
      if (file.size > 1_000_000) throw new Error('Fichier trop volumineux (1 Mo maximum)');
      return brandAdmin('importCsv', { csv: await readCsv(file) });
    },
    onSuccess: ({ brand }) => { toast({ title: `${brand.product_count} article(s) importé(s)` }); onDone(); },
    onError: notifyError(toast),
  });

  return (
    <div className="space-y-4">
      <p className="text-xs leading-relaxed text-muted-foreground">
        Colonnes obligatoires : « titre » et « image » (adresse https d'une photo en ligne). Facultatives : id, prix, devise, lien, disponible (oui/non). Chaque import remplace tout le catalogue. 2000 articles et 1 Mo maximum.
      </p>
      <a href={`data:text/csv;charset=utf-8,${encodeURIComponent(TEMPLATE)}`} download="modele-catalogue.csv" className="login-aurora gap-2 !py-2.5 !text-[14px]">
        <Download className="h-4 w-4" /> Télécharger le modèle
      </a>
      <label className={`btn-aurora flex w-full !rounded-xl !py-3 !text-[15px] ${upload.isPending ? 'pointer-events-none opacity-40' : ''}`}>
        <Upload className="h-4 w-4" /> {upload.isPending ? 'Import...' : 'Importer mon fichier CSV'}
        <input
          type="file"
          accept=".csv,text/csv"
          className="sr-only"
          onChange={(e) => { const file = e.target.files[0]; e.target.value = ''; if (file) upload.mutate(file); }}
        />
      </label>
    </div>
  );
}