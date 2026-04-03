"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const whatsappMessage = encodeURIComponent(`Hi! I'd like to book an appointment at ${siteConfig.name}.`)
  const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${whatsappMessage}`

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Ready for a Fresh Look?
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Book Your Slot Now
          </h2>
          <p className="animate-on-scroll opacity-0 animation-delay-200 text-xl text-muted-foreground mb-10">
            Skip the wait. Reserve your premium grooming experience via WhatsApp.
          </p>
          <Button
            asChild
            size="lg"
            className="animate-on-scroll opacity-0 animation-delay-300 text-lg uppercase tracking-wider px-10 py-6 h-auto gap-3"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Book via WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
