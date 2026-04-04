'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageToggle } from '@/components/LanguageToggle';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t('navbar.services') },
    { href: '#team', label: t('navbar.ourTeam') },
    { href: '#gallery', label: t('navbar.gallery') },
    { href: '#testimonials', label: t('navbar.reviews') },
    { href: '#location', label: t('navbar.location') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
              <Scissors className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 uppercase tracking-[0.15em] font-medium group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle />
            <Button
              asChild
              className="luxury-btn uppercase tracking-[0.15em] px-8 py-6 h-auto rounded-full font-medium shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-500"
            >
              <Link href="/booking">{t('navbar.booking')}</Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-3 rounded-xl hover:bg-secondary transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}
      >
        <nav className="container mx-auto px-6 py-8 flex flex-col gap-6 bg-background/95 backdrop-blur-xl border-t border-border/50">
          <div className="flex justify-center mb-4">
            <LanguageToggle />
          </div>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors duration-300 uppercase tracking-[0.15em] py-2 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            className="mt-4 uppercase tracking-[0.15em] rounded-full py-6 h-auto font-medium"
          >
            <Link href="/booking">{t('navbar.booking')}</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
