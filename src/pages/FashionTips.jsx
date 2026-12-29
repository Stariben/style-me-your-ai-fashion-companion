import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import StyleProfileSection from '@/components/tips/StyleProfileSection';
import { Sparkles, Palette, Shirt, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import { getFashionTips } from '@/lib/fashionTipsContent';

const ICONS = { palette: Palette, shirt: Shirt, sparkles: Sparkles, camera: Camera };
const IMAGES = {
  palette: 'https://media.base44.com/images/public/69c1a602ac220e242945c724/401d4371d_generated_image.png',
  shirt: 'https://media.base44.com/images/public/69c1a602ac220e242945c724/04a9c4683_generated_image.png',
  sparkles: 'https://media.base44.com/images/public/69c1a602ac220e242945c724/9578f5daa_generated_image.png',
  camera: 'https://media.base44.com/images/public/69c1a602ac220e242945c724/5ae581718_generated_image.png',
};

export default function FashionTips() {
  const { lang } = useLang();
  const content = getFashionTips(lang);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    base44.auth.isAuthenticated().then(setIsAuthenticated);
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5 pb-32">
      <div className="pb-5 pt-8">
        <span className="eyebrow mb-4">
          <Sparkles className="h-3 w-3 text-aurora-pink" />
          StyleMe
        </span>
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-foreground">{content.title}</h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="pb-8"
      >
        <p className="surface-accent mb-8 p-5 text-sm leading-relaxed text-foreground/90">
          {content.intro}
        </p>

        {isAuthenticated && <StyleProfileSection copy={content.profile} />}

        <div className="mb-8 space-y-10">
          {content.sections.map((section) => {
            const Icon = ICONS[section.icon];
            return (
              <section key={section.heading}>
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-aurora-pink text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-[18px] font-semibold text-foreground">{section.heading}</h2>
                </div>
                <img
                  src={IMAGES[section.icon]}
                  alt={section.heading}
                  loading="lazy"
                  className="mb-3 aspect-[16/9] w-full rounded-2xl border border-white/10 object-cover"
                />
                <div className="space-y-2.5">
                  {section.items.map((item) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="surface p-4"
                    >
                      <h3 className="mb-1 text-[13.5px] font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <Link to="/analyze" className="btn-aurora w-full !text-base">
          <Sparkles className="h-5 w-5" />
          {content.cta}
        </Link>
      </motion.div>
    </div>
  );
}