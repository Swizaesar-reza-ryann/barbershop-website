import { Header } from "@/components/header"
import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { Team } from "@/components/Team"
import { Gallery } from "@/components/Gallery"
import { Testimonials } from "@/components/Testimonials"
import { Location } from "@/components/location"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/Footer"

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <Services />
      <Team />
      <Gallery />
      <Testimonials />
      <Location />
      <CTA />
      <Footer />
    </main>
  )
}
