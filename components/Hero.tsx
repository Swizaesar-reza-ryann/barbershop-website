"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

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

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={siteConfig.hero.image}
          alt={`${siteConfig.name} interior`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.3em] text-sm mb-6">
          Established {siteConfig.established}
        </p>
        <h1 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
          {siteConfig.hero.headline}<br />
          <span className="text-primary">{siteConfig.hero.headlineAccent}</span>
        </h1>
        <p className="animate-on-scroll opacity-0 animation-delay-200 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
          {siteConfig.hero.subtitle}
        </p>
        <div className="animate-on-scroll opacity-0 animation-delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-lg uppercase tracking-wider px-8">
            <Link href="/booking">Book Appointment</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg uppercase tracking-wider px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <a href="#services">Our Services</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll to services"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  )
}
