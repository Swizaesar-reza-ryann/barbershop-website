import Link from "next/link"
import { Scissors, ArrowLeft } from "lucide-react"
import { BookingForm } from "@/components/BookingForm"

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <Scissors className="h-8 w-8 text-primary transition-transform group-hover:rotate-45" />
              <span className="font-serif text-2xl font-bold tracking-tight">NOIR</span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Schedule Your Visit
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Book Appointment
            </h1>
            <p className="text-muted-foreground">
              Fill out the form below and we&apos;ll confirm your booking via WhatsApp.
            </p>
          </div>

          <BookingForm whatsappNumber="12125551234" />

          {/* Contact Info */}
          <div className="mt-16 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground mb-2">
              Prefer to call? Reach us at
            </p>
            <a
              href="tel:+12125551234"
              className="text-xl font-semibold text-primary hover:underline"
            >
              (212) 555-1234
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
