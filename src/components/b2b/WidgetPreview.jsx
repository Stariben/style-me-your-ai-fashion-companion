const PHOTO = 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=85';

export default function WidgetPreview() {
  return (
    <figure className="aurora-rise mx-auto w-full max-w-sm" style={{ animationDelay: '0.15s' }}>
      <div className="surface-accent p-3">
        <div className="flex items-center gap-1.5 px-2 pb-3 pt-1">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 text-[11px] text-muted-foreground">votre-boutique.com</span>
        </div>
        <img src={PHOTO} alt="Exemple d'article porté" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        <div className="btn-aurora mt-3 w-full !py-3.5 !text-sm" aria-hidden="true">Essayer sur ma photo</div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">Aperçu illustratif du widget</figcaption>
    </figure>
  );
}