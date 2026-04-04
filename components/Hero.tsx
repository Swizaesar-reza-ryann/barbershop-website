'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={siteConfig.hero.image}
          alt={`${siteConfig.name} interior`}
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Layered Gradient Overlays for Premium Feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_var(--background)_100%)] opacity-60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />
      <div className="absolute top-1/4 right-10 w-px h-32 bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center">
        <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs md:text-sm mb-8 font-medium">
          {t('hero.established')} {siteConfig.established}
        </p>
        <h1 className="animate-on-scroll opacity-0 animation-delay-100 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 tracking-tight text-balance leading-none">
          {t('hero.title')}
          <br />
          <span className="gold-gradient">{t('hero.subtitle')}</span>
        </h1>
        <p className="animate-on-scroll opacity-0 animation-delay-200 text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          {t('hero.description')}
        </p>
        <div className="animate-on-scroll opacity-0 animation-delay-300 flex flex-col sm:flex-row gap-5 justify-center">
          <Button
            asChild
            size="lg"
            className="luxury-btn text-base md:text-lg uppercase tracking-[0.2em] px-10 py-7 h-auto rounded-full font-medium shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-500"
          >
            <Link href="/booking">{t('hero.cta')}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="luxury-btn text-base md:text-lg uppercase tracking-[0.2em] px-10 py-7 h-auto rounded-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500"
          >
            <a href="#services">{t('hero.services')}</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#services"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-all duration-500 group"
        aria-label="Scroll to services"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs uppercase tracking-[0.3em] opacity-60 group-hover:opacity-100 transition-opacity">
            Explore
          </span>
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </div>
      </a>
    </section>
  );
}
