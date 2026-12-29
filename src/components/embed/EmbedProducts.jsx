import { widgetTexts as t } from '@/lib/widgetTexts';

export default function EmbedProducts({ products, selectedId, onSelect, onMore }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold">{t.choose}</h2>
      {!products.length && <p className="text-sm text-muted-foreground">{t.empty}</p>}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {products.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            aria-pressed={selectedId === p.id}
            className={`glass-soft overflow-hidden rounded-xl text-left ${selectedId === p.id ? 'ring-2 ring-aurora-pink' : ''}`}
          >
            <img src={p.image_url} alt="" className="aspect-square w-full object-cover" />
            <span className="block truncate px-2 pt-1.5 text-xs font-medium">{p.title}</span>
            <span className="block px-2 pb-1.5 text-xs text-muted-foreground">{p.price} {p.currency}</span>
          </button>
        ))}
      </div>
      {onMore && <button onClick={onMore} className="login-aurora mt-3 w-full !py-2 !text-sm">{t.more}</button>}
    </section>
  );
}