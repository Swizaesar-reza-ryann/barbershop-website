'use client';

import { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

export function Location() {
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
    <section id="location" ref={sectionRef} className="py-32 lg:py-40 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
            {t('location.subtitle')}
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('location.title')}
          </h2>
          <div className="animate-on-scroll opacity-0 animation-delay-200 mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Map */}
          <div className="animate-on-scroll opacity-0 animation-delay-200 relative aspect-video lg:aspect-auto lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-black/20">
            <iframe
              src={siteConfig.address.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${siteConfig.name} Location`}
            />
          </div>

          {/* Info */}
          <div className="animate-on-scroll opacity-0 animation-delay-300 flex flex-col justify-center">
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500 shadow-lg shadow-primary/5">
                  <MapPin className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{t('location.address')}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500 shadow-lg shadow-primary/5">
                  <Clock className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{t('location.hours')}</h3>
                  <div className="text-muted-foreground space-y-2">
                    {siteConfig.hours.map(schedule => (
                      <p key={schedule.days} className="flex justify-between gap-8">
                        <span>{t(`hours.${schedule.days}`)}</span>
                        <span className="text-foreground font-medium">{schedule.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500 shadow-lg shadow-primary/5">
                  <Phone className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{t('location.contact')}</h3>
                  <p className="text-muted-foreground">
                    <a
                      href={`tel:+${siteConfig.phoneRaw}`}
                      className="hover:text-primary transition-colors duration-300 text-lg"
                    >
                      {siteConfig.phone}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
