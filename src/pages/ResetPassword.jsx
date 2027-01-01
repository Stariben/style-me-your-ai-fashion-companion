import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Loader2, AlertTriangle } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { useLang } from "@/lib/i18n";
import { authText } from "@/lib/authTexts";

const STRINGS = {
  fr: { title: "Nouveau mot de passe", subtitle: "Entrez votre nouveau mot de passe", newPass: "Nouveau mot de passe", confirmPass: "Confirmer le mot de passe", mismatch: "Les mots de passe ne correspondent pas", submit: "Réinitialiser", submitting: "Réinitialisation...", invalidTitle: "Lien invalide", invalidSubtitle: "Ce lien de réinitialisation est manquant ou invalide", invalidText: "Le lien que vous avez utilisé semble incomplet. Demandez un nouvel email de réinitialisation.", requestNew: "Demander un nouveau lien" },
  en: { title: "New password", subtitle: "Enter your new password below", newPass: "New Password", confirmPass: "Confirm Password", mismatch: "Passwords do not match", submit: "Reset password", submitting: "Resetting...", invalidTitle: "Invalid reset link", invalidSubtitle: "This password reset link is missing or invalid", invalidText: "The link you used appears to be incomplete. Please request a new password reset email.", requestNew: "Request a new link" },
};

export default function ResetPassword() {
  const { lang } = useLang();
  const s = STRINGS[lang] || STRINGS.fr;

  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError(s.mismatch);
      return;
    }
    setLoading(true);
    try {
      await base44.auth.resetPassword({ resetToken, newPassword });
      window.location.href = "/login";
    } catch {
      setError(authText(lang, "reset"));
    } finally {
      setLoading(false);
    }
  };

  if (!resetToken) {
    return (
      <AuthLayout
        icon={AlertTriangle}
        title={s.invalidTitle}
        subtitle={s.invalidSubtitle}
        footer={
          <Link to="/forgot-password" className="text-primary font-medium hover:underline">
            {s.requestNew}
          </Link>
        }
      >
        <p className="text-sm text-foreground text-center">{s.invalidText}</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={Lock} title={s.title} subtitle={s.subtitle}>
      {error && (
        <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">{s.newPass}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="password" type="password" autoComplete="new-password" autoFocus placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="h-11 rounded-xl border-white/12 bg-white/[0.04] pl-10 text-[15px]" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm">{s.confirmPass}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="confirm" type="password" autoComplete="new-password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-11 rounded-xl border-white/12 bg-white/[0.04] pl-10 text-[15px]" required />
          </div>
        </div>
        <Button type="submit" className="btn-aurora w-full !rounded-xl !py-3.5 !text-base" disabled={loading}>
          {loading ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{s.submitting}</>
          ) : s.submit}
        </Button>
      </form>
    </AuthLayout>
  );
}