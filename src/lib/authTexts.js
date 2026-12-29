// Error messages of the sign-in pages
const TEXTS = {
  fr: { login: "Email ou mot de passe invalide", register: "Erreur lors de la création du compte", code: "Code de vérification invalide", resend: "Erreur lors du renvoi du code", reset: "Erreur lors de la réinitialisation", verifyEmail: "Email pas encore vérifié ? Recevoir un code" },
  en: { login: "Invalid email or password", register: "Could not create the account", code: "Invalid verification code", resend: "Could not resend the code", reset: "Could not reset the password", verifyEmail: "Email not verified yet? Get a code" },
  es: { login: "Email o contraseña incorrectos", register: "No se pudo crear la cuenta", code: "Código de verificación no válido", resend: "No se pudo reenviar el código", reset: "No se pudo restablecer la contraseña", verifyEmail: "¿Email sin verificar? Recibir un código" },
  ru: { login: "Неверный email или пароль", register: "Не удалось создать аккаунт", code: "Неверный код подтверждения", resend: "Не удалось отправить код повторно", reset: "Не удалось сбросить пароль", verifyEmail: "Email не подтверждён? Получить код" },
  zh: { login: "邮箱或密码错误", register: "无法创建账户", code: "验证码无效", resend: "无法重新发送验证码", reset: "无法重置密码", verifyEmail: "邮箱尚未验证？获取验证码" },
  pt: { login: "Email ou senha inválidos", register: "Não foi possível criar a conta", code: "Código de verificação inválido", resend: "Não foi possível reenviar o código", reset: "Não foi possível redefinir a senha", verifyEmail: "Email ainda não verificado? Receber um código" },
};

export const authText = (lang, key) => (TEXTS[lang] || TEXTS.fr)[key];