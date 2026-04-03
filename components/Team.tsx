"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Instagram } from "lucide-react"

const barbers = [
  {
    name: "Marcus Cole",
    specialty: "Master Barber & Founder",
    image: "/images/barber-1.jpg",
    instagram: "#",
  },
  {
    name: "James Rivera",
    specialty: "Fade Specialist",
    image: "/images/barber-2.jpg",
    instagram: "#",
  },
  {
    name: "David Chen",
    specialty: "Beard Expert",
    image: "/images/barber-3.jpg",
    instagram: "#",
  },
]

export function Team() {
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

  return (
    <section id="team" ref={sectionRef} className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.3em] text-sm mb-4">
            Meet The Artists
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl font-bold">
            Our Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {barbers.map((barber, index) => (
            <Card
              key={barber.name}
              className={`animate-on-scroll opacity-0 animation-delay-${(index + 1) * 100} bg-card border-border overflow-hidden group`}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <a
                  href={barber.instagram}
                  className="absolute bottom-4 right-4 p-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0"
                  aria-label={`${barber.name}'s Instagram`}
                >
                  <Instagram className="h-5 w-5 text-primary-foreground" />
                </a>
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="font-serif text-xl font-semibold mb-1">{barber.name}</h3>
                <p className="text-primary text-sm uppercase tracking-wider">{barber.specialty}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
