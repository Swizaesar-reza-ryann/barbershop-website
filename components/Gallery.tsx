'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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
    <>
      <section id="gallery" ref={sectionRef} className="py-32 lg:py-40 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.4em] text-xs mb-6 font-medium">
              {t('gallery.subtitle')}
            </p>
            <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t('gallery.title')}
            </h2>
            <div className="animate-on-scroll opacity-0 animation-delay-200 mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-8">
            {siteConfig.gallery.map((image, index) => (
              <button
                key={image.src}
                onClick={() => setSelectedImage(image.src)}
                className={`animate-on-scroll opacity-0 animation-delay-${((index % 3) + 1) * 100} relative aspect-square overflow-hidden rounded-2xl group cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-500`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                    {t('gallery.view')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/98 backdrop-blur-xl animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-8 right-8 p-3 text-muted-foreground hover:text-primary transition-all duration-300 rounded-full hover:bg-secondary"
            onClick={() => setSelectedImage(null)}
            aria-label="Close gallery"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative w-full max-w-5xl aspect-square m-6 rounded-2xl overflow-hidden shadow-2xl">
            <Image src={selectedImage} alt="Gallery image" fill className="object-contain" />
          </div>
        </div>
      )}
    </>
  );
}
