// Error messages of the sign-in pages
const TEXTS = {
  fr: { login: "Email ou mot de passe invalide", register: "Erreur lors de la création du compte", code: "Code de vérification invalide", resend: "Erreur lors du renvoi du code", reset: "Erreur lors de la réinitialisation", verifyEmail: "Email pas encore vérifié ? Recevoir un code" },
  en: { login: "Invalid email or password", register: "Could not create the account", code: "Invalid verification code", resend: "Could not resend the code", reset: "Could not reset the password", verifyEmail: "Email not verified yet? Get a code" },
};

export const authText = (lang, key) => (TEXTS[lang] || TEXTS.fr)[key];