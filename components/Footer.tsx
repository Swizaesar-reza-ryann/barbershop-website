import Link from "next/link"
import { Scissors, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scissors className="h-8 w-8 text-primary" />
              <span className="font-serif text-2xl font-bold tracking-tight">NOIR</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Premium grooming experience since 2018. Where precision meets style.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                Services
              </a>
              <a href="#team" className="text-muted-foreground hover:text-primary transition-colors">
                Our Team
              </a>
              <a href="#gallery" className="text-muted-foreground hover:text-primary transition-colors">
                Gallery
              </a>
              <Link href="/booking" className="text-muted-foreground hover:text-primary transition-colors">
                Book Now
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="text-muted-foreground space-y-2">
              <p>123 Main Street, Suite 100</p>
              <p>New York, NY 10001</p>
              <p>
                <a href="tel:+12125551234" className="hover:text-primary transition-colors">
                  (212) 555-1234
                </a>
              </p>
              <p>
                <a href="mailto:info@noirbarbershop.com" className="hover:text-primary transition-colors">
                  info@noirbarbershop.com
                </a>
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            {currentYear} Noir Barbershop. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
