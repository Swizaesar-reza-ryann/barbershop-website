'use client';

import Link from 'next/link';
import { Scissors, ArrowLeft } from 'lucide-react';
import { BookingForm } from '@/components/BookingForm';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageToggle } from '@/components/LanguageToggle';
import { siteConfig } from '@/lib/site-config';

export default function BookingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <Scissors className="h-8 w-8 text-primary transition-transform group-hover:rotate-45" />
              <span className="font-display text-2xl font-bold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <LanguageToggle />
              <Link
                href="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                {t('booking.backToHome')}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              {t('booking.subtitle')}
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{t('booking.title')}</h1>
            <p className="text-muted-foreground">{t('booking.description')}</p>
          </div>

          <BookingForm />

          {/* Contact Info */}
          <div className="mt-16 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground mb-2">{t('booking.preferToCall')}</p>
            <a
              href="tel:+6282258526357"
              className="text-xl font-semibold text-primary hover:underline"
            >
              (+62) 82258526357
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
