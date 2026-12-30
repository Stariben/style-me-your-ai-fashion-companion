export default function ShopifyHelp() {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      Dans le{' '}
      <a href="https://dev.shopify.com/dashboard/" target="_blank" rel="noreferrer" className="underline">Dev Dashboard Shopify</a>
      {' '}(même organisation que votre boutique) : créez une application avec le droit « read_products », publiez la version, installez-la sur la boutique, puis copiez le Client ID et le secret dans « Settings ». Le secret est chiffré et conservé côté serveur uniquement.
    </p>
  );
}