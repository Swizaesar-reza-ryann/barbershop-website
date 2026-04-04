'use client';

import { useState } from 'react';
import { Scissors, MessageCircle, Calendar, Clock, User, Phone } from 'lucide-react';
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

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  });
  const { t, formatPrice } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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
      : formData.date;

    const message = `${t('booking.whatsappMessage')}
${t('booking.nameLabel')}: ${formData.name}
${t('booking.serviceLabel')}: ${serviceName}
${t('booking.dateLabel')}: ${formattedDate}
${t('booking.timeLabel')}: ${formData.time}`;

    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(message)}`;

    // Use location.href for better mobile compatibility (opens WhatsApp app directly)
    window.location.href = whatsappUrl;
  };

  const isFormValid =
    formData.name && formData.phone && formData.service && formData.date && formData.time;

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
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
        <Input
          id="date"
          type="date"
          min={today}
          value={formData.date}
          onChange={e => setFormData({ ...formData, date: e.target.value })}
          required
          className="bg-card border-border focus:border-primary h-12"
        />
      </div>

      {/* Time */}
      <div className="space-y-2">
        <Label htmlFor="time" className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          {t('booking.time')}
        </Label>
        <Select
          value={formData.time}
          onValueChange={value => setFormData({ ...formData, time: value })}
        >
          <SelectTrigger className="bg-card border-border focus:border-primary h-12">
            <SelectValue placeholder={t('booking.selectTime')} />
          </SelectTrigger>
          <SelectContent>
            {siteConfig.timeSlots.map(time => (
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
        {t('booking.submit')}
      </Button>

      <p className="text-center text-sm text-muted-foreground">{t('booking.redirectNote')}</p>
    </form>
  );
}
