"use client"

import { useEffect, useRef } from "react"
import { Scissors, Sparkles, Palette, Baby } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Scissors,
    title: "Haircut",
    description: "Precision cuts tailored to your style. Includes consultation, wash, cut, and styling.",
    price: "$35",
  },
  {
    icon: Sparkles,
    title: "Beard Trim",
    description: "Expert beard shaping and grooming. Hot towel treatment included for the perfect finish.",
    price: "$25",
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description: "Professional color services from subtle highlights to bold transformations.",
    price: "$60+",
  },
  {
    icon: Baby,
    title: "Kids Cut",
    description: "Gentle, patient service for our youngest clients. Fun experience guaranteed.",
    price: "$20",
  },
]

export function Services() {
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
    <section id="services" ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.3em] text-sm mb-4">
            What We Offer
          </p>
          <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl font-bold">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`animate-on-scroll opacity-0 animation-delay-${(index + 1) * 100} bg-card border-border hover:border-primary transition-all duration-300 group`}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <p className="text-3xl font-bold text-primary">{service.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
