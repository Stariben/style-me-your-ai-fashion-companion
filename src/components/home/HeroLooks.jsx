const LOOKS = [
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&q=85', tag: 'Smart Casual', score: '9.2', delay: '0s' },
  { src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=85', tag: 'Streetwear', score: '8.7', delay: '0.13s' },
  { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&q=85', tag: 'Minimal', score: '9.5', delay: '0.26s' },
];

export default function HeroLooks() {
  return (
    <div className="mt-10 mb-16 grid grid-cols-3 gap-2.5 md:mt-14 md:gap-5">
      {LOOKS.map((item) => (
        <article
          key={item.tag}
          className="aurora-rise group relative overflow-hidden rounded-[20px] border border-white/10 bg-card shadow-[0_24px_50px_-32px_rgba(0,0,0,0.95)]"
          style={{ animationDelay: item.delay }}
        >
          <img
            src={item.src}
            alt=""
            className="block aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3 pb-3 text-[11px] font-semibold text-white md:px-5 md:pb-5 md:text-sm">
            <span className="truncate">{item.tag}</span>
            <span className="shrink-0 rounded-full border border-amber-300/30 bg-amber-300/15 px-2 py-0.5 text-amber-200">
              ★ {item.score}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}