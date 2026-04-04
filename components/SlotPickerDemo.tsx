'use client';

import React, { useState } from 'react';
import { SlotPicker, TimeSlot } from './SlotPicker';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageCircle, Clock, Calendar } from 'lucide-react';

export const SlotPickerDemo: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    service: 'Haircut',
    date: '2024-01-15',
  });

  const handleSubmit = () => {
    if (!selectedSlot) {
      alert('Please select a time slot');
      return;
    }

    // Simulate WhatsApp message
    const message = `Hello, I want to book:
Name: ${formData.name}
Service: ${formData.service}
Date: ${formData.date}
Time: ${selectedSlot.time}`;

    console.log('WhatsApp Message:', message);
    alert(`Would send to WhatsApp:\n\n${message}`);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Slot Picker Demo</h1>
          <p className="text-muted-foreground">
            Interactive time slot selection with availability status
          </p>
        </div>

        {/* Booking Form Demo */}
        <Card className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Form Fields */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Booking Details
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-card border border-border focus:border-primary"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Service</label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-card border border-border focus:border-primary"
                  >
                    <option value="Haircut">Haircut - $35</option>
                    <option value="Beard Trim">Beard Trim - $25</option>
                    <option value="Hair Styling">Hair Styling - $60</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-card border border-border focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Slot Picker */}
            <div>
              <h3 className="text-xl font-semibold flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                Select Time Slot
              </h3>
              <SlotPicker selectedDate={formData.date} onSlotSelect={setSelectedSlot} />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-border">
            <Button
              onClick={handleSubmit}
              disabled={!selectedSlot}
              size="lg"
              className="w-full h-12 text-lg gap-3"
            >
              <MessageCircle className="h-5 w-5" />
              Book via WhatsApp
            </Button>
          </div>
        </Card>

        {/* Features Showcase */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-3">✨ Smart Availability</h3>
            <p className="text-sm text-muted-foreground">
              Simulates real booking patterns with peak hours showing limited availability
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-3">🎨 Premium Design</h3>
            <p className="text-sm text-muted-foreground">
              Matches your barbershop's dark theme with smooth animations and hover effects
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-3">📱 Mobile Responsive</h3>
            <p className="text-sm text-muted-foreground">
              Adapts grid layout for smaller screens with 2-column layout on mobile
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SlotPickerDemo;
