import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const EMPTY = { brand_name: '', contact_name: '', email: '', website: '', platform: 'shopify', message: '', company_fax: '' };
const FIELDS = [
  ['brand_name', 'Marque *', 'text', true],
  ['contact_name', 'Votre nom *', 'text', true],
  ['email', 'Email professionnel *', 'email', true],
  ['website', 'Site de la boutique', 'text', false],
];
const BOX = 'h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm';

export default function DemoForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await base44.functions.invoke('demoRequest', form);
      setStatus('sent');
    } catch (err) {
      setError(err.response?.data?.error || 'Envoi impossible. Réessayez.');
      setStatus('idle');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="surface-accent mt-8 flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 className="h-9 w-9 text-emerald-400" />
        <p className="font-display text-xl font-semibold">Demande enregistrée</p>
        <p className="text-sm text-muted-foreground">Merci, notre équipe vous recontactera à l’adresse indiquée.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="surface mt-8 grid gap-4 p-6 sm:grid-cols-2">
      {FIELDS.map(([key, label, type, required]) => (
        <label key={key} className="space-y-1.5 text-sm font-semibold">
          {label}
          <Input type={type} required={required} maxLength={200} value={form[key]} onChange={set(key)} className={BOX} />
        </label>
      ))}
      <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">
        Plateforme e-commerce
        <select value={form.platform} onChange={set('platform')} className={`${BOX} block`}>
          <option value="shopify" className="bg-card">Shopify</option>
          <option value="woocommerce" className="bg-card">WooCommerce (WordPress)</option>
          <option value="prestashop" className="bg-card">PrestaShop</option>
          <option value="other" className="bg-card">Autre</option>
        </select>
      </label>
      <label className="space-y-1.5 text-sm font-semibold sm:col-span-2">
        Votre projet
        <Textarea maxLength={1000} value={form.message} onChange={set('message')} className="h-28 rounded-xl border-white/10 bg-white/[0.04]" />
      </label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company_fax} onChange={set('company_fax')} className="hidden" />
      {error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{error}</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-aurora disabled:opacity-60 sm:col-span-2">
        {status === 'sending' ? 'Envoi…' : 'Demander une démo'}
      </button>
      <p className="text-xs text-muted-foreground sm:col-span-2">
        Ces informations servent uniquement à traiter votre demande. <Link to="/privacy" className="underline">Politique de confidentialité</Link>.
      </p>
    </form>
  );
}