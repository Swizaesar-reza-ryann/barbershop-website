'use client';

import { useState } from 'react';
import { Calendar, Clock, User, Phone, MessageCircle, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { siteConfig } from '@/lib/site-config';
import { useTranslation } from '@/hooks/useTranslation';
import { SlotPicker, TimeSlot } from '@/components/SlotPicker';
import { BookingModal } from '@/components/BookingModal';

type Language = 'id' | 'en';

export function BookingForm() {
  // Get today's date for default value
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: todayString, // Default to today
    time: '',
    notes: '',
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [showModal, setShowModal] = useState(false);
  const { t, formatPrice } = useTranslation();

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedTimeSlot(slot);
    setFormData({ ...formData, time: slot.time });
  };

  const handleConfirmBooking = () => {
    // Close modal first
    setShowModal(false);

    // Get service name for WhatsApp message
    const selectedService = siteConfig.services.find(s => s.id === formData.service);
    const serviceName = selectedService?.title || formData.service;

    // Format date for display
    const formattedDate = formData.date
      ? new Date(formData.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : '';

    const savedLanguage = localStorage.getItem('language') as Language;

    // Create multi-language WhatsApp message
    const getWhatsAppMessage = (lang: Language) => {
      if (lang === 'id') {
        return (
          `Halo ${siteConfig.name},\n\n` +
          `Saya ingin melakukan booking untuk layanan berikut:\n\n` +
          `📋 *Detail Booking:*\n` +
          `👤 Nama: ${formData.name}\n` +
          `📞 Telepon: ${formData.phone}\n` +
          `💈 Layanan: ${serviceName}\n` +
          `📅 Tanggal: ${formattedDate}\n` +
          `⏰ Waktu: ${selectedTimeSlot?.time}\n` +
          `📝 Catatan: ${formData.notes || 'Tidak ada catatan'}\n\n` +
          `Mohon konfirmasi ketersediaan jam tersebut.\n\n` +
          `Terima kasih! 🙏`
        );
      } else {
        return (
          `Hello ${siteConfig.name},\n\n` +
          `I would like to book the following services:\n\n` +
          `📋 *Booking Details:*\n` +
          `👤 Name: ${formData.name}\n` +
          `📞 Phone: ${formData.phone}\n` +
          `💈 Service: ${serviceName}\n` +
          `📅 Date: ${formattedDate}\n` +
          `⏰ Time: ${selectedTimeSlot?.time}\n` +
          `📝 Notes: ${formData.notes || 'No notes'}\n\n` +
          `Please confirm the availability of this time.\n\n` +
          `Thank you! 🙏`
        );
      }
    };

    const message = getWhatsAppMessage(savedLanguage);

    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(message)}`;

    // Use location.href for better mobile compatibility (opens WhatsApp app directly)
    window.location.href = whatsappUrl;
  };

  const validateTimeSlot = (slot: TimeSlot): boolean => {
    // Check if slot is within business hours (9 AM - 8 PM)
    const [hours, minutes] = slot.time.split(':').map(Number);
    const hourIn24 = hours;

    // Business hours: 9:00 AM to 8:00 PM (21:00)
    if (hourIn24 < 9 || hourIn24 >= 21) {
      return false;
    }

    // Check if slot is on a 30-minute interval
    if (minutes !== 0 && minutes !== 30) {
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Name validation
    if (!formData.name || formData.name.trim().length < 2) {
      alert(t('booking.invalidName') || 'Please enter a valid name (at least 2 characters)');
      return;
    }

    // Phone validation
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (
      !formData.phone ||
      !phoneRegex.test(formData.phone) ||
      formData.phone.replace(/\D/g, '').length < 10
    ) {
      alert(t('booking.invalidPhone') || 'Please enter a valid phone number (at least 10 digits)');
      return;
    }

    // Service validation
    if (!formData.service) {
      alert(t('booking.selectService') || 'Please select a service');
      return;
    }

    // Date validation
    if (!formData.date) {
      alert(t('booking.selectDate') || 'Please select a date');
      return;
    }

    // Time slot validation
    if (!selectedTimeSlot) {
      alert(t('booking.selectTimeSlot'));
      return;
    }

    // Time validation
    if (!validateTimeSlot(selectedTimeSlot)) {
      alert(t('booking.invalidTimeSlot') || 'Selected time slot is not valid');
      return;
    }
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const isFormValid =
    formData.name && formData.phone && formData.service && formData.date && selectedTimeSlot;

  // Get maximum date (3 months from now)
  const maxDate = new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // 3 months from now

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            {t('booking.name')}
          </Label>
          <Input
            id="name"
            type="text"
            placeholder={t('booking.namePlaceholder')}
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
            className="bg-card border-border focus:border-primary h-12"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            {t('booking.phone')}
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder={t('booking.phonePlaceholder')}
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
            required
            className="bg-card border-border focus:border-primary h-12"
          />
        </div>

        {/* Service */}
        <div className="space-y-2">
          <Label htmlFor="service" className="flex items-center gap-2">
            <Scissors className="h-4 w-4 text-primary" />
            {t('booking.service')}
          </Label>
          <Select
            value={formData.service}
            onValueChange={value => setFormData({ ...formData, service: value })}
          >
            <SelectTrigger className="bg-card border-border focus:border-primary h-12">
              <SelectValue placeholder={t('booking.selectService')} />
            </SelectTrigger>
            <SelectContent>
              {siteConfig.services.map(service => (
                <SelectItem key={service.id} value={service.id}>
                  {service.title} - {formatPrice(service.priceValue)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            {t('booking.date')}
          </Label>
          <div className="relative">
            <Input
              id="date"
              type="date"
              min={todayString}
              max={maxDate}
              value={formData.date}
              onChange={e => setFormData({ ...formData, date: e.target.value })}
              required
              placeholder={t('booking.datePlaceholder') || 'Select a date'}
              className="bg-card border-border focus:border-primary h-12 pl-10"
            />
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
          <p className="text-xs text-muted-foreground">
            {t('booking.dateNote') || 'Bookings available for today up to 3 months ahead'}
          </p>
        </div>

        {/* Time Slot Picker */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            {t('booking.time')}
          </Label>
          <SlotPicker
            selectedDate={formData.date}
            onSlotSelect={handleSlotSelect}
            className="mt-4"
          />
        </div>

        {/* Submit */}
        <Button
          type="button"
          size="lg"
          disabled={!isFormValid}
          className="w-full h-14 text-lg uppercase tracking-wider gap-3 mt-8"
          onClick={handleShowModal}
        >
          <MessageCircle className="h-5 w-5" />
          {t('booking.submit')}
        </Button>

        <p className="text-center text-sm text-muted-foreground">{t('booking.redirectNote')}</p>
      </form>

      {/* Luxury Booking Modal */}
      <BookingModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmBooking}
        bookingDetails={{
          name: formData.name,
          phone: formData.phone,
          service: formData.service,
          date: formData.date,
          time: selectedTimeSlot?.time || '',
          notes: formData.notes,
        }}
      />
    </>
  );
}
