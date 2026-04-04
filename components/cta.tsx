'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { Notification } from '@/components/Notification';

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();
  const [showNotification, setShowNotification] = useState(false);

  const handleBookingClick = () => {
    // Show professional notification
    setShowNotification(true);

    // Redirect to booking page after a short delay
    setTimeout(() => {
      window.location.href = '/booking';
    }, 1000);
  };

  const closeNotification = () => {
    setShowNotification(false);
  };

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
    <>
      {showNotification && (
        <Notification
          message="Setelah booking harap datang 15 menit sebelum jadwal yang sudah ditentukan"
          onClose={closeNotification}
        />
      )}

      <section ref={sectionRef} className="py-32 lg:py-40 relative overflow-hidden">
        {/* Elegant Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* Decorative Lines */}
        <div className="absolute top-1/2 left-0 w-1/4 h-px bg-gradient-to-r from-transparent to-primary/20 hidden lg:block" />
        <div className="absolute top-1/2 right-0 w-1/4 h-px bg-gradient-to-l from-transparent to-primary/20 hidden lg:block" />

        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
              {t('cta.subtitle')}
            </p>
            <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 tracking-tight text-balance">
              {t('cta.title')}
            </h2>
            <p className="animate-on-scroll opacity-0 animation-delay-200 text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              {t('cta.description')}
            </p>
            <Button
              onClick={handleBookingClick}
              size="lg"
              className="luxury-btn text-base md:text-lg uppercase tracking-[0.2em] px-12 py-8 h-auto gap-4 rounded-full font-medium shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 animate-glow"
            >
              <MessageCircle className="h-6 w-6" />
              {t('cta.bookNow')}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
