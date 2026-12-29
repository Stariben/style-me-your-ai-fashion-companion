import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authText } from "@/lib/authTexts";
import { base44 } from "@/api/base44Client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Loader2 } from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";
import AppleIcon from "@/components/AppleIcon";
import AuthLayout from "@/components/AuthLayout";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { safeReturnTo } from "@/lib/authReturnTo";

// Localized strings per language
const LOGIN_STRINGS = {
  fr: { title: "Bon retour", subtitle: "Connectez-vous pour analyser vos looks", google: "Continuer avec Google", apple: "Continuer avec Apple", or: "ou", emailLabel: "Email", passLabel: "Mot de passe", forgot: "Mot de passe oublié ?", submit: "Se connecter", submitting: "Connexion...", noAccount: "Pas encore de compte ?", register: "Créer un compte", emailPlaceholder: "vous@exemple.com", passPlaceholder: "••••••••" },
  en: { title: "Welcome back", subtitle: "Log in to analyze your looks", google: "Continue with Google", apple: "Continue with Apple", or: "or", emailLabel: "Email", passLabel: "Password", forgot: "Forgot password?", submit: "Log in", submitting: "Logging in...", noAccount: "Don't have an account?", register: "Create one", emailPlaceholder: "you@example.com", passPlaceholder: "••••••••" },
  es: { title: "Bienvenido de nuevo", subtitle: "Inicia sesión para analizar tus looks", google: "Continuar con Google", apple: "Continuar con Apple", or: "o", emailLabel: "Email", passLabel: "Contraseña", forgot: "¿Olvidaste tu contraseña?", submit: "Iniciar sesión", submitting: "Iniciando...", noAccount: "¿No tienes cuenta?", register: "Crear una", emailPlaceholder: "tu@ejemplo.com", passPlaceholder: "••••••••" },
  ru: { title: "С возвращением", subtitle: "Войдите, чтобы анализировать образы", google: "Войти через Google", apple: "Войти через Apple", or: "или", emailLabel: "Email", passLabel: "Пароль", forgot: "Забыли пароль?", submit: "Войти", submitting: "Вход...", noAccount: "Нет аккаунта?", register: "Создать", emailPlaceholder: "вы@пример.com", passPlaceholder: "••••••••" },
  zh: { title: "欢迎回来", subtitle: "登录以分析您的造型", google: "通过 Google 继续", apple: "通过 Apple 继续", or: "或", emailLabel: "邮箱", passLabel: "密码", forgot: "忘记密码？", submit: "登录", submitting: "登录中...", noAccount: "没有账户？", register: "注册", emailPlaceholder: "您@示例.com", passPlaceholder: "••••••••" },
  pt: { title: "Bem-vindo de volta", subtitle: "Entre para analisar seus looks", google: "Continuar com Google", apple: "Continuar com Apple", or: "ou", emailLabel: "Email", passLabel: "Senha", forgot: "Esqueceu a senha?", submit: "Entrar", submitting: "Entrando...", noAccount: "Não tem conta?", register: "Criar conta", emailPlaceholder: "voce@exemplo.com", passPlaceholder: "••••••••" },
};

const FIELD = "h-11 rounded-xl border-white/12 bg-white/[0.04] pl-10 text-[15px] placeholder:text-muted-foreground/60 focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30";
const SOCIAL = "flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] text-sm font-semibold text-foreground transition-colors hover:border-white/25 hover:bg-white/[0.08]";

export default function Login() {
  const { lang } = useLang();
  const s = LOGIN_STRINGS[lang] || LOGIN_STRINGS.fr;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      window.location.href = safeReturnTo();
    } catch {
      setError(authText(lang, "login"));
    } finally {
      setLoading(false);
    }
  };

  // Lets someone who left sign-up before entering the code finish verification
  const navigate = useNavigate();
  const handleVerifyEmail = async () => {
    await base44.auth.resendOtp(email).catch(() => {});
    navigate(`/register${window.location.search}`, { state: { verifyEmail: email } });
  };

  const dest = safeReturnTo();
  const handleGoogle = () => base44.auth.loginWithProvider("google", dest);
  const handleApple = () => base44.auth.loginWithProvider("apple", dest);

  return (
    <AuthLayout
      imgSrc="/icons/icon-192.png"
      title={s.title}
      subtitle={s.subtitle}
      footer={
        <>
          {s.noAccount}{" "}
          <Link to={`/register${window.location.search}`} className="font-semibold text-primary hover:underline">
            {s.register}
          </Link>
        </>
      }
    >
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        {/* Social buttons */}
        <div className="mb-5 space-y-2.5">
          <button type="button" onClick={handleGoogle} className={SOCIAL}>
            <GoogleIcon className="h-[18px] w-[18px]" />
            {s.google}
          </button>
          <button type="button" onClick={handleApple} className={SOCIAL}>
            <AppleIcon className="h-[18px] w-[18px]" />
            {s.apple}
          </button>
        </div>

        {/* Divider */}
        <div className="relative mb-5">
          <div className="rule-glow absolute inset-x-0 top-1/2" />
          <div className="relative flex justify-center">
            <span className="bg-[#151122] px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {s.or}
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-center text-sm text-destructive">
            {error}
            {email && (
              <button type="button" onClick={handleVerifyEmail} className="mt-2 block w-full font-semibold text-primary underline">
                {authText(lang, "verifyEmail")}
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-[13px] font-medium text-muted-foreground">{s.emailLabel}</Label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                placeholder={s.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={FIELD}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-[13px] font-medium text-muted-foreground">{s.passLabel}</Label>
              <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
                {s.forgot}
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder={s.passPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={FIELD}
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-aurora mt-1 w-full !rounded-xl !py-3.5 !text-base disabled:opacity-50">
            {loading ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> {s.submitting}</>
            ) : (
              s.submit
            )}
          </button>
        </form>
      </motion.div>
    </AuthLayout>
  );
}