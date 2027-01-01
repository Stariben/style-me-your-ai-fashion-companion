import { useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, Loader2 } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { useLang } from "@/lib/i18n";

const STRINGS = {
  fr: { title: "Mot de passe oublié", subtitle: "Entrez votre email pour recevoir un lien de réinitialisation", label: "Email", placeholder: "vous@exemple.com", submit: "Envoyer le lien", submitting: "Envoi...", sent: "Si un compte existe avec cet email, vous recevrez un lien de réinitialisation.", back: "Retour à la connexion" },
  en: { title: "Forgot password", subtitle: "Enter your email to receive a reset link", label: "Email", placeholder: "you@example.com", submit: "Send reset link", submitting: "Sending...", sent: "If an account exists with that email, you'll receive a password reset link shortly.", back: "Back to log in" },
};

export default function ForgotPassword() {
  const { lang } = useLang();
  const s = STRINGS[lang] || STRINGS.fr;

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await base44.auth.resetPasswordRequest(email);
    } catch {
      // Always show success regardless
    } finally {
      setLoading(false);
      setSent(true);
    }
  };

  return (
    <AuthLayout
      icon={Mail}
      title={s.title}
      subtitle={s.subtitle}
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          <ArrowLeft className="w-3 h-3 inline mr-1" />{s.back}
        </Link>
      }
    >
      {sent ? (
        <p className="text-sm text-foreground text-center">{s.sent}</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{s.label}</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                placeholder={s.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl border-white/12 bg-white/[0.04] pl-10 text-[15px]"
                required
              />
            </div>
          </div>
          <Button type="submit" className="btn-aurora w-full !rounded-xl !py-3.5 !text-base" disabled={loading}>
            {loading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{s.submitting}</>
            ) : s.submit}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}