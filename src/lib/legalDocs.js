// B2B terms and privacy policy. French and English here, other languages in ./legal/.
// When the terms change, update every language and bump TERMS_VERSION in base44/shared/termsConsent.ts.
import { toSections } from './legal/toSections';
import es from './legal/es';
import pt from './legal/pt';
import ru from './legal/ru';
import zh from './legal/zh';

const DOCS = {
  fr: {
    terms: {
      updated: 'Dernière mise à jour : décembre 2026',
      introTitle: 'Ces conditions s’appliquent aux marques clientes de StyleMe.',
      intro: 'Elles encadrent l’accès à l’espace marques, au widget d’essayage virtuel et à l’API. L’utilisation de ces services vaut acceptation.',
      sections: toSections([
        ['Objet et public', 'StyleMe fournit aux professionnels de la mode un service d’essayage virtuel par intelligence artificielle, à intégrer à leur boutique en ligne par un widget ou une API. L’offre est destinée aux entreprises, et non aux consommateurs.'],
        ['Accès', 'L’accès est ouvert sur invitation, après une demande de démonstration, puis soumis à la validation de la marque. Une demande de démonstration n’engage aucune des parties. La marque garantit l’exactitude de ses informations et le pouvoir de la personne qui agit en son nom.'],
        ['Compte, clés et boutique', 'La marque protège ses identifiants, sa clé API, sa clé de widget et les identifiants d’accès à sa boutique, et signale sans délai tout usage non autorisé.'],
        ['Catalogue et contenus', 'La marque conserve ses droits sur son catalogue, ses images et ses signes distinctifs. Elle autorise StyleMe à les importer et les traiter pour fournir le service, et garantit disposer des droits nécessaires.'],
        ['Obligations envers les visiteurs', 'La marque informe ses visiteurs de l’usage de l’essayage virtuel et du traitement de leur photo, dispose d’une base légale valable, y compris via l’API, et ne propose pas le service à des mineurs sans l’autorisation requise. Elle ne l’utilise pas à des fins illicites, trompeuses ou portant atteinte aux personnes.'],
        ['Quotas et limites', 'Chaque marque dispose d’un quota mensuel d’essayages. Le widget limite aussi le nombre d’essais par visiteur et par heure. Les tentatives échouées peuvent être décomptées.'],
        ['Conditions financières', 'Le prix, la facturation et le quota applicables sont ceux convenus par écrit avec la marque avant la mise en service.'],
        ['Résultats générés par IA', 'Les aperçus sont indicatifs. Ils ne garantissent ni la taille, ni la coupe, ni les couleurs, ni le rendu réel d’un article. La marque conserve leur signalement comme contenus générés par IA.'],
        ['Disponibilité et responsabilité', 'Le service est fourni sans garantie de disponibilité continue ni d’absence d’erreur. Dans les limites permises par la loi, StyleMe n’est pas responsable des pertes indirectes, ni des décisions d’achat ou retours liés aux aperçus.'],
        ['Suspension et fin', 'StyleMe peut suspendre ou retirer un accès en cas de manquement, d’abus ou de risque pour la sécurité. La marque peut cesser d’utiliser le service à tout moment, sous réserve des engagements convenus par écrit.'],
        ['Données personnelles', 'La Politique de confidentialité décrit les traitements. Pour les photos des visiteurs, la marque est responsable du traitement et StyleMe agit pour son compte.'],
        ['Anciens comptes grand public', 'L’analyse de tenues destinée aux particuliers n’est plus proposée. Pour toute demande sur des crédits achetés et non utilisés, contactez-nous. Vos droits légaux restent inchangés.'],
        ['Modifications et contact', 'Ces conditions peuvent évoluer ; une nouvelle acceptation peut être demandée aux titulaires d’un compte. Pour toute question, utilisez la page Contact.'],
      ]),
    },
    privacy: {
      updated: 'Dernière mise à jour : décembre 2026',
      commitment: 'Nous n’utilisons pas les photos des visiteurs pour entraîner nos modèles d’IA et nous ne vendons pas de données personnelles.',
      sections: toSections([
        ['Qui est concerné et qui est responsable', 'Cette politique concerne les personnes qui demandent une démonstration, les utilisateurs de l’espace marques et les visiteurs qui essaient un article. StyleMe est responsable du traitement des demandes et des comptes. Pour l’essayage sur la boutique d’une marque, la marque est responsable du traitement et StyleMe agit pour son compte.'],
        ['Demandes de démonstration', 'Nous recueillons le nom de la marque, votre nom, votre email professionnel, le site, la plateforme et votre message, uniquement pour répondre à votre demande (mesures précontractuelles et intérêt légitime). Seuls nos administrateurs y accèdent. Vous pouvez demander leur suppression.'],
        ['Comptes et boutiques des marques', 'Nous traitons le nom et l’email du compte, les informations de la marque, le catalogue importé, l’adresse de la boutique et ses identifiants d’accès (secret chiffré), les données des clés et l’historique des essayages, pour exécuter le contrat et sécuriser le service.'],
        ['Photos des visiteurs', 'Avec l’accord du visiteur, sa photo est stockée en privé et transmise à un prestataire d’IA pour créer l’aperçu. La marque peut voir le résultat. Aucun compte n’est nécessaire.'],
        ['Données techniques', 'Pour limiter les abus, le widget enregistre une empreinte de l’adresse IP du visiteur, l’article essayé et la date. Le site utilise le stockage local du navigateur pour la connexion et les préférences.'],
        ['Destinataires', 'Les données sont traitées par nos prestataires d’hébergement, d’intelligence artificielle et d’envoi d’emails, ainsi que par Stripe pour les paiements et la plateforme e-commerce de la marque (Shopify, WooCommerce ou PrestaShop) pour l’import du catalogue. Certains peuvent être situés hors de l’Union européenne.'],
        ['Durées de conservation', 'Un résultat d’essayage cesse d’être consultable dans l’espace marque à l’expiration de la durée choisie par la marque (30 jours par défaut). Cela ne garantit pas l’effacement physique du fichier, et les photos envoyées ne sont pas effacées automatiquement. Vous pouvez demander leur effacement via la page Contact. Les demandes de démonstration et les comptes sont conservés tant que nécessaire à leur finalité ou jusqu’à leur suppression.'],
        ['Vos droits', 'Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité, vous opposer au traitement ou retirer votre accord. Un visiteur peut s’adresser à la marque ou à nous. Vous pouvez aussi saisir l’autorité de protection des données (en France, la CNIL).'],
        ['Suppression d’un compte', 'Les paramètres du compte permettent d’exporter les données et de supprimer le compte, la marque, le catalogue et l’historique des essayages. L’accès aux fichiers est alors coupé ; leur effacement physique peut être demandé via la page Contact.'],
        ['Anciens comptes grand public', 'Les photos et analyses des anciens comptes restent exportables et supprimables depuis les paramètres du compte. Les preuves de paiement et de renonciation au droit de rétractation (identifiant, email, pack, référence, date, langue, adresse IP) sont conservées 5 ans.'],
      ]),
    },
  },
  en: {
    terms: {
      updated: 'Last updated: December 2026',
      introTitle: 'These terms apply to StyleMe’s brand customers.',
      intro: 'They govern access to the brand space, the virtual try-on widget and the API. Using these services means you accept them.',
      sections: toSections([
        ['Purpose and audience', 'StyleMe provides fashion businesses with an AI virtual try-on service to embed in their online store through a widget or an API. The offer is intended for businesses, not consumers.'],
        ['Access', 'Access is by invitation, after a demo request, and subject to approval of the brand. A demo request commits neither party. The brand warrants that its information is accurate and that the person acting for it is authorised to do so.'],
        ['Account, keys and store', 'The brand protects its credentials, API key, widget key and store access credentials, and reports any unauthorised use without delay.'],
        ['Catalog and content', 'The brand keeps its rights to its catalog, images and trademarks. It allows StyleMe to import and process them to provide the service, and warrants it holds the necessary rights.'],
        ['Obligations towards visitors', 'The brand informs its visitors about the virtual try-on and the processing of their photo, has a valid legal basis, including through the API, and does not offer the service to minors without the required authorisation. It must not use it for unlawful, misleading or harmful purposes.'],
        ['Quotas and limits', 'Each brand has a monthly try-on quota. The widget also limits attempts per visitor per hour. Failed attempts may count.'],
        ['Fees', 'Price, billing and quota are those agreed in writing with the brand before the service goes live.'],
        ['AI-generated results', 'Previews are indicative. They do not guarantee size, fit, colours or the actual look of an item. The brand keeps them labelled as AI-generated.'],
        ['Availability and liability', 'The service is provided without a guarantee of continuous or error-free availability. To the extent permitted by law, StyleMe is not liable for indirect losses, or for purchases or returns connected to previews.'],
        ['Suspension and termination', 'StyleMe may suspend or withdraw access in case of breach, abuse or security risk. The brand may stop using the service at any time, subject to commitments agreed in writing.'],
        ['Personal data', 'The Privacy Policy describes the processing. For visitor photos, the brand is the data controller and StyleMe acts on its behalf.'],
        ['Former consumer accounts', 'Outfit analysis for individuals is no longer offered. For any request about purchased, unused credits, contact us. Your statutory rights are unaffected.'],
        ['Changes and contact', 'These terms may change; account holders may be asked to accept them again. For any question, use the Contact page.'],
      ]),
    },
    privacy: {
      updated: 'Last updated: December 2026',
      commitment: 'We do not use visitor photos to train our AI models and we do not sell personal data.',
      sections: toSections([
        ['Who is concerned and who is responsible', 'This policy covers people requesting a demo, brand space users and visitors trying on an item. StyleMe is the controller for demo requests and accounts. For try-on on a brand’s store, the brand is the controller and StyleMe acts on its behalf.'],
        ['Demo requests', 'We collect the brand name, your name, work email, website, platform and message, only to answer your request (pre-contractual steps and legitimate interest). Only our administrators can access them. You may ask for deletion.'],
        ['Brand accounts and stores', 'We process the account name and email, brand information, imported catalog, store address and access credentials (secret encrypted), key data and try-on history, to perform the contract and secure the service.'],
        ['Visitor photos', 'With the visitor’s consent, their photo is stored privately and sent to an AI provider to create the preview. The brand can see the result. No account is needed.'],
        ['Technical data', 'To limit abuse, the widget records a fingerprint of the visitor’s IP address, the item tried and the date. The site uses browser local storage for sign-in and preferences.'],
        ['Recipients', 'Data is processed by our hosting, artificial intelligence and email providers, as well as Stripe for payments and the brand’s e-commerce platform (Shopify, WooCommerce or PrestaShop) for catalog import. Some may be located outside the European Union.'],
        ['Retention', 'A try-on result can no longer be viewed in the brand space once the period chosen by the brand expires (30 days by default). This does not guarantee physical erasure of the file, and uploaded photos are not erased automatically. You may request erasure through the Contact page. Demo requests and accounts are kept as long as needed for their purpose or until deleted.'],
        ['Your rights', 'You may request access, rectification, erasure, restriction or portability, object to processing or withdraw consent. A visitor may contact the brand or us. You may also complain to a data protection authority (in France, the CNIL).'],
        ['Account deletion', 'Account settings let you export your data and delete the account, brand, catalog and try-on history. Access to files is then cut off; physical erasure can be requested through the Contact page.'],
        ['Former consumer accounts', 'Photos and analyses from former accounts can still be exported and deleted from account settings. Payment and withdrawal-waiver proofs (user ID, email, pack, reference, date, language, IP address) are kept for 5 years.'],
      ]),
    },
  },
};

Object.assign(DOCS, { es, pt, ru, zh });

export const legalDocs = (lang) => DOCS[lang] || DOCS.en;