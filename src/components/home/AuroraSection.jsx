import { motion } from 'framer-motion';

export default function AuroraSection({ id, title, subtitle, children, align = 'center' }) {
  return (
    <section id={id} className="px-5 md:px-10">
      <div className="mx-auto max-w-[1280px] py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mb-10 md:mb-14 ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}
        >
          <span className={`mb-5 flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`}>
            <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-primary to-aurora-pink" />
            <span className="h-1.5 w-1.5 rounded-full bg-aurora-pink/80" />
          </span>
          <h2 className="font-display text-[1.85rem] font-bold leading-[1.1] text-foreground sm:text-[2.3rem] md:text-[2.9rem]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}