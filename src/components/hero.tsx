import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { useI18n } from '@/locale';
import { Button } from '@/components/ui/button';
import { glass } from '@/lib/glass';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const Hero: React.FC = () => {
  const { t, locale } = useI18n();

  return (
    <div
      className="relative flex min-h-[100svh] max-w-[100vw] flex-col items-center justify-center gap-3 px-[clamp(16px,4vw,32px)] pt-[clamp(88px,10vw,120px)] pb-[clamp(56px,8vw,96px)] text-center"
      id="hero"
    >
      <motion.h1
        className="text-4xl font-bold sm:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <TypeAnimation
          sequence={['Rao Yuchen', 2000, '饶宇晨', 1500, 'Ryan', 1500, '饒宇晨', 1500]}
          speed={20}
          repeat={Infinity}
        />
      </motion.h1>
      <motion.p
        className="mt-4 text-muted-foreground"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        viewport={{ once: true }}
      >
        {t('hero.subtitle')}
      </motion.p>
      <motion.div
        className="mt-3 flex w-52 flex-col gap-3"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Button
          className="h-10 w-full text-base"
          onClick={() =>
            document.getElementById('footer')?.scrollIntoView({
              behavior: 'smooth',
              block: 'end',
              inline: 'nearest',
            })
          }
        >
          {t('hero.contact')}
        </Button>
        <a
          href="https://www.buymeacoffee.com/ycrao573"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            glass,
            'inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg px-2.5 leading-none text-foreground transition-colors hover:bg-white/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none dark:hover:bg-white/12',
            // Poppins only has Latin glyphs, so use it for English only
            locale === 'en' ? "font-['Poppins'] text-base font-medium" : 'text-base font-medium',
          )}
        >
          <span aria-hidden="true">☕</span>
          {t('hero.coffee')}
        </a>
      </motion.div>
    </div>
  );
};

export default Hero;
