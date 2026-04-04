'use client';

import React, { useState } from 'react';
import { Clock, AlertCircle } from 'lucide-react';

export type SlotStatus = 'available' | 'full';

export interface TimeSlot {
  time: string;
  status: SlotStatus;
}

interface SlotPickerProps {
  selectedDate?: string;
  onSlotSelect?: (slot: TimeSlot) => void;
  className?: string;
}

export const SlotPicker: React.FC<SlotPickerProps> = ({
  selectedDate,
  onSlotSelect,
  className = '',
}) => {
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  // Check if slot time is in the past or too soon (only for today)
  const isSlotInPast = (time: string): boolean => {
    if (!selectedDate) return false;

    const today = new Date();
    const selectedDateObj = new Date(selectedDate);

    // Only check for today
    if (selectedDateObj.toDateString() !== today.toDateString()) {
      return false;
    }

    const [hours, minutes] = time.split(':').map(Number);
    const slotTime = new Date();
    slotTime.setHours(hours, minutes, 0, 0);

    // Add 30 minutes buffer for booking preparation time
    const nowPlusBuffer = new Date(today.getTime() + 30 * 60 * 1000);

    return slotTime < nowPlusBuffer;
  };

  // Enhanced availability data with dynamic time-based disabling
  // Priority 1: Time-based logic (past/too soon slots disabled)
  // Priority 2: Deterministic patterns for realism
  //
  // Time-based rules:
  // - Disable all past time slots
  // - Disable next immediate slot (30-minute buffer for booking preparation)
  // - Enable future slots only
  //
  // Buffer rule: slotTime >= currentTime + 30 minutes
  const generateTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const startHour = 9; // 9 AM
    const endHour = 20; // 8 PM
    const interval = 30; // 30 minutes

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

        // Simulate availability patterns
        let status: SlotStatus = 'available';

        // Priority 1: Check if slot is in the past or too soon (only for today)
        if (isSlotInPast(time)) {
          status = 'full'; // Mark past/too-soon slots as not available
        }

        slots.push({ time, status });
      }
    }

    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Check if all slots are disabled for today
  const allSlotsDisabled =
    selectedDate &&
    new Date(selectedDate).toDateString() === new Date().toDateString() &&
    timeSlots.every(slot => slot.status === 'full');

  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.status === 'full') return;

    setSelectedSlot(slot);
    onSlotSelect?.(slot);
  };

  const getSlotButtonClasses = (slot: TimeSlot, isSelected: boolean) => {
    const baseClasses =
      'relative px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 border';

    if (slot.status === 'full') {
      // Check if it's a past slot for today
      const isPast = isSlotInPast(slot.time);
      if (isPast && selectedDate) {
        const today = new Date().toDateString();
        const selectedDateObj = new Date(selectedDate);
        const isToday = selectedDateObj.toDateString() === today;

        if (isToday) {
          return `${baseClasses} bg-red-900/20 border-red-800/50 text-red-400 cursor-not-allowed opacity-60`;
        }
      }
      return `${baseClasses} bg-gray-800/50 border-gray-700 text-gray-500 cursor-not-allowed opacity-50`;
    }

    if (isSelected) {
      return `${baseClasses} bg-primary border-primary text-black shadow-lg shadow-primary/20 scale-105`;
    }

    // Available (no limited status anymore)
    return `${baseClasses} bg-card border-border text-muted-foreground hover:bg-primary hover:border-primary hover:text-black hover:shadow-lg hover:shadow-primary/20 hover:scale-105 cursor-pointer`;
  };

  const getSlotTitle = (slot: TimeSlot): string => {
    if (slot.status === 'full') {
      const isPast = isSlotInPast(slot.time);
      if (isPast && selectedDate) {
        const today = new Date().toDateString();
        const selectedDateObj = new Date(selectedDate);
        const isToday = selectedDateObj.toDateString() === today;

        if (isToday) {
          const now = new Date();
          const [hours, minutes] = slot.time.split(':').map(Number);
          const slotTime = new Date();
          slotTime.setHours(hours, minutes, 0, 0);

          if (slotTime < now) {
            return 'Unavailable (time passed)';
          } else {
            return 'Unavailable (too soon - need 30 min buffer)';
          }
        }
      }
      return 'Unavailable (fully booked)';
    }

    return `Book ${slot.time}`;
  };

  const getStatusIcon = (status: SlotStatus, time: string) => {
    if (status === 'full') {
      const isPast = isSlotInPast(time);
      if (isPast && selectedDate) {
        const today = new Date().toDateString();
        const selectedDateObj = new Date(selectedDate);
        const isToday = selectedDateObj.toDateString() === today;

        if (isToday) {
          return '⏰'; // Clock icon for past time
        }
      }
      return '✕'; // X for fully booked
    }
    // No icon for available slots
    return '';
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Message when all slots are disabled */}
      {allSlotsDisabled && (
        <div className="bg-red-900/20 border border-red-800/50 rounded-lg p-4 text-center">
          <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-2" />
          <p className="text-red-400 font-medium">No available slots for today</p>
          <p className="text-red-300 text-sm mt-1">
            Please select a future date to see available time slots
          </p>
        </div>
      )}

      {/* Selected Slot Summary */}
      {selectedSlot && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20">
          <Clock className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">
            Selected time: {selectedSlot.time}
          </span>
        </div>
      )}

      {/* Time Slots Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {timeSlots.map(slot => {
          const isSelected = selectedSlot?.time === slot.time;
          return (
            <button
              key={slot.time}
              onClick={() => handleSlotSelect(slot)}
              disabled={slot.status === 'full'}
              className={getSlotButtonClasses(slot, isSelected)}
              title={getSlotTitle(slot)}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="font-bold">{slot.time}</span>
                {getStatusIcon(slot.status, slot.time) && (
                  <span className="absolute top-1 right-1 text-xs">
                    {getStatusIcon(slot.status, slot.time)}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Error Message (if needed) */}
      {!selectedSlot && (
        <div className="flex items-center gap-2 text-amber-500 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>Please select a time slot to continue</span>
        </div>
      )}
    </div>
  );
};

export default SlotPicker;
