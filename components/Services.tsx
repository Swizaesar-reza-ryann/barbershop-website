'use client';

import { useEffect, useRef } from 'react';
import { Scissors, Sparkles, Palette, Baby } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scissors,
  Sparkles,
  Palette,
  Baby,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, formatPrice } = useTranslation();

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

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const displayServices = siteConfig.services.slice(0, 4);

  return (
    <section id="services" ref={sectionRef} className="py-32 lg:py-40 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
            {t('services.subtitle')}
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('services.title')}
          </h2>
          <div className="animate-on-scroll opacity-0 animation-delay-200 mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Scissors;
            return (
              <div
                key={service.id}
                className={`animate-on-scroll opacity-0 animation-delay-${(index + 1) * 100} premium-card p-10 text-center group hover:translate-y-[-8px] transition-all duration-500 border border-border/50 hover:border-primary/30`}
              >
                <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500 shadow-lg shadow-primary/5">
                  <Icon className="h-9 w-9 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-center mb-2">
                  {t(`services.${service.key}.name`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {t(`services.${service.key}.description`)}
                </p>
                <div className="pt-6 border-t border-border/50">
                  <p className="text-3xl font-bold gold-gradient">
                    {formatPrice(service.priceValue)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
