const TEXTS = {
  fr: {
    title: 'Essayage virtuel',
    photo: '1. Ajoutez votre photo (de face, en pied)',
    changePhoto: 'Changer de photo',
    choose: '2. Choisissez un article',
    more: 'Voir plus',
    empty: 'Aucun article disponible pour le moment.',
    consent: "J'accepte que ma photo soit traitée par IA par Style Me pour créer l'aperçu. Elle est stockée en privé et la marque peut voir le résultat.",
    privacy: 'Confidentialité',
    tryOn: 'Essayer',
    generating: 'Création de votre aperçu… (environ 30 secondes)',
    ai: 'Généré par IA',
    buy: "Voir l'article",
    unavailable: "L'essayage n'est pas disponible.",
    quota: "L'essayage n'est plus disponible ce mois-ci.",
    too_many: "Trop d'essais. Réessayez dans une heure.",
    bad_image: 'Photo non reconnue. Choisissez une image JPEG ou PNG.',
    failed: "L'essayage a échoué. Réessayez.",
  },
  en: {
    title: 'Virtual try-on',
    photo: '1. Add your photo (front view, full length)',
    changePhoto: 'Change photo',
    choose: '2. Pick an item',
    more: 'Show more',
    empty: 'No items available right now.',
    consent: 'I agree that Style Me processes my photo with AI to create the preview. It is stored privately and the brand can see the result.',
    privacy: 'Privacy',
    tryOn: 'Try it on',
    generating: 'Creating your preview… (about 30 seconds)',
    ai: 'AI-generated',
    buy: 'View item',
    unavailable: 'Try-on is not available.',
    quota: 'Try-on is no longer available this month.',
    too_many: 'Too many attempts. Try again in an hour.',
    bad_image: 'Photo not recognized. Choose a JPEG or PNG image.',
    failed: 'The try-on failed. Please try again.',
  },
};

export const widgetTexts = TEXTS[navigator.language?.startsWith('fr') ? 'fr' : 'en'];

// Shrinks the photo before sending it
export async function resizePhoto(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.88);
}