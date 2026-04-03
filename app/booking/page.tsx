"use client"

import { useState } from "react"
import Link from "next/link"
import { Scissors, ArrowLeft, MessageCircle, Calendar, Clock, User, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const services = [
  { value: "haircut", label: "Haircut - $35", price: 35 },
  { value: "beard-trim", label: "Beard Trim - $25", price: 25 },
  { value: "hair-coloring", label: "Hair Coloring - $60+", price: 60 },
  { value: "kids-cut", label: "Kids Cut - $20", price: 20 },
  { value: "haircut-beard", label: "Haircut + Beard Trim - $55", price: 55 },
]

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
]

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const selectedService = services.find(s => s.value === formData.service)
    const serviceName = selectedService?.label.split(" - ")[0] || formData.service
    
    // Format date for display
    const formattedDate = formData.date 
      ? new Date(formData.date).toLocaleDateString("en-US", { 
          weekday: "long", 
          year: "numeric", 
          month: "long", 
          day: "numeric" 
        })
      : formData.date
    
    const message = `Hello, I would like to book a haircut.
Name: ${formData.name}
Service: ${serviceName}
Date: ${formattedDate}
Time: ${formData.time}`

    const whatsappNumber = "12125551234" // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    // Use location.href for better mobile compatibility (opens WhatsApp app directly)
    window.location.href = whatsappUrl
  }

  const isFormValid = formData.name && formData.phone && formData.service && formData.date && formData.time

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0]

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

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-card border-border focus:border-primary h-12"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="bg-card border-border focus:border-primary h-12"
              />
            </div>

            {/* Service */}
            <div className="space-y-2">
              <Label htmlFor="service" className="flex items-center gap-2">
                <Scissors className="h-4 w-4 text-primary" />
                Select Service
              </Label>
              <Select
                value={formData.service}
                onValueChange={(value) => setFormData({ ...formData, service: value })}
              >
                <SelectTrigger className="bg-card border-border focus:border-primary h-12">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      {service.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Preferred Date
              </Label>
              <Input
                id="date"
                type="date"
                min={today}
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="bg-card border-border focus:border-primary h-12"
              />
            </div>

            {/* Time */}
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Preferred Time
              </Label>
              <Select
                value={formData.time}
                onValueChange={(value) => setFormData({ ...formData, time: value })}
              >
                <SelectTrigger className="bg-card border-border focus:border-primary h-12">
                  <SelectValue placeholder="Choose a time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              disabled={!isFormValid}
              className="w-full h-14 text-lg uppercase tracking-wider gap-3 mt-8"
            >
              <MessageCircle className="h-5 w-5" />
              Book via WhatsApp
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              You&apos;ll be redirected to WhatsApp to confirm your booking.
            </p>
          </form>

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
