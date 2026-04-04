'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

export function Team() {
  const sectionRef = useRef<HTMLElement>(null);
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

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="team" ref={sectionRef} className="py-32 lg:py-40 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
            {t('team.subtitle')}
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('team.title')}
          </h2>
          <div className="animate-on-scroll opacity-0 animation-delay-200 mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {siteConfig.team.map((barber, index) => (
            <div
              key={barber.name}
              className={`animate-on-scroll opacity-0 animation-delay-${(index + 1) * 100} group`}
            >
              <div className="premium-card overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={barber.image}
                    alt={barber.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Instagram Link */}
                  <a
                    href={barber.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-6 right-6 p-4 bg-primary/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hover:bg-primary shadow-lg"
                    aria-label={`${barber.name}'s Instagram`}
                  >
                    <Instagram className="h-5 w-5 text-primary-foreground" />
                  </a>
                </div>
                <div className="p-8 text-center">
                  <h3 className="font-serif text-2xl font-semibold mb-2 tracking-tight">
                    {barber.name}
                  </h3>
                  <p className="text-primary text-sm uppercase tracking-[0.2em] font-medium">
                    {barber.specialty}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
