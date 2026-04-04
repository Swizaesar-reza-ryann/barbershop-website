'use client';

import Link from 'next/link';
import { Scissors, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  const quickLinks = [
    { href: '#services', label: t('footer.quickLinks.services') },
    { href: '#team', label: t('footer.quickLinks.ourTeam') },
    { href: '#gallery', label: t('footer.quickLinks.gallery') },
    { href: '#testimonials', label: t('footer.quickLinks.reviews') },
    { href: '#location', label: t('footer.quickLinks.location') },
    { href: '/booking', label: t('footer.quickLinks.bookNow') },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-background to-secondary/30 pt-24 pb-12">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                <Scissors className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-6">
                {siteConfig.name}
              </h3>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-8">{siteConfig.description}</p>
            <div className="flex gap-4">
              {Object.entries(siteConfig.social).map(([platform, url]) => {
                const Icon = socialIcons[platform] || Instagram;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-secondary/50 hover:bg-primary/20 text-muted-foreground hover:text-primary transition-all duration-300"
                    aria-label={platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">
              {t('footer.quickLinks.title')}
            </h3>
            <ul className="space-y-4">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">{t('footer.hours.title')}</h3>
            <ul className="space-y-4">
              {siteConfig.hours.map(schedule => (
                <li key={schedule.days} className="text-sm">
                  <span className="text-muted-foreground">
                    {t(`hours.${schedule.days}`)}: {schedule.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">{t('footer.contact.title')}</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm leading-relaxed">
                  {t('footer.contact.address')}
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`tel:+${siteConfig.phoneRaw}`}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                >
                  {t('footer.contact.phone')}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                >
                  {t('footer.contact.email')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-muted-foreground text-sm">{t('footer.copyright')}</p>
            <div className="flex gap-8">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
              >
                {t('footer.privacyPolicy')}
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
              >
                {t('footer.termsOfService')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
