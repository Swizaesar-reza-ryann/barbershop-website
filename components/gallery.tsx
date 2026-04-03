"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Modern fade haircut" },
  { src: "/images/gallery-2.jpg", alt: "Beard grooming" },
  { src: "/images/gallery-3.jpg", alt: "Classic pompadour" },
  { src: "/images/gallery-4.jpg", alt: "Textured crop" },
  { src: "/images/gallery-5.jpg", alt: "Barber at work" },
  { src: "/images/gallery-6.jpg", alt: "Hot towel treatment" },
]

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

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
    <>
      <section id="gallery" ref={sectionRef} className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="animate-on-scroll opacity-0 text-primary uppercase tracking-[0.3em] text-sm mb-4">
              Our Work
            </p>
            <h2 className="animate-on-scroll opacity-0 animation-delay-100 font-serif text-4xl md:text-5xl font-bold">
              Gallery
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                onClick={() => setSelectedImage(image.src)}
                className={`animate-on-scroll opacity-0 animation-delay-${(index % 3 + 1) * 100} relative aspect-square overflow-hidden rounded-lg group cursor-pointer`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close gallery"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative w-full max-w-4xl aspect-square m-4">
            <Image
              src={selectedImage}
              alt="Gallery image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
