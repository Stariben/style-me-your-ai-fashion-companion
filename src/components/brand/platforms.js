export const PLATFORMS = {
  shopify: {
    label: 'Shopify',
    fields: [
      { key: 'shopDomain', label: 'Domaine Shopify', placeholder: 'maboutique.myshopify.com', required: true },
      { key: 'storeUrl', label: 'Adresse publique du site (optionnel)', placeholder: 'https://www.mamarque.com' },
      { key: 'clientId', label: 'Client ID', required: true },
      { key: 'clientSecret', label: 'Secret client', secret: true, required: true },
    ],
  },
  woocommerce: {
    label: 'WooCommerce',
    fields: [
      { key: 'storeUrl', label: 'Adresse de la boutique', placeholder: 'https://www.mamarque.com', required: true },
      { key: 'clientId', label: 'Clé client (ck_...)', required: true },
      { key: 'clientSecret', label: 'Code secret client (cs_...)', secret: true, required: true },
    ],
    help: 'Dans WordPress : WooCommerce, Réglages, Avancé, API REST, Ajouter une clé, avec le droit « Lecture » sur un compte administrateur. Le code secret est chiffré et les deux clés restent côté serveur.',
  },
  prestashop: {
    label: 'PrestaShop',
    fields: [
      { key: 'storeUrl', label: 'Adresse de la boutique', placeholder: 'https://www.mamarque.com', required: true },
      { key: 'apiKey', label: 'Clé webservice', secret: true, required: true },
      { key: 'currency', label: 'Devise de vos prix', placeholder: 'EUR', required: true },
    ],
    help: 'Dans PrestaShop : Paramètres avancés, Webservice. Activez le service web, puis créez une clé avec le seul droit « GET » sur « products ». La clé est chiffrée et conservée côté serveur.',
  },
  csv: { label: 'Fichier CSV' },
};