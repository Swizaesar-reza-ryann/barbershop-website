'use client';

import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

export function Testimonials() {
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
    <section id="testimonials" ref={sectionRef} className="py-32 lg:py-40 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
            {t('testimonials.subtitle')}
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t('testimonials.title')}
          </h2>
          <div className="animate-on-scroll opacity-0 animation-delay-200 mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {siteConfig.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`animate-on-scroll opacity-0 animation-delay-${(index + 1) * 100} premium-card p-10 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:translate-y-[-4px]`}
            >
              <Quote className="h-12 w-12 text-primary/20 mb-6" />
              <div className="flex gap-1.5 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base italic">
                {`"${testimonial.text}"`}
              </p>
              <div className="pt-6 border-t border-border/50">
                <p className="font-serif text-lg font-semibold">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
