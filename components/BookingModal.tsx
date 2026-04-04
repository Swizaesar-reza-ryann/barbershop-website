'use client';

import { X, MessageCircle } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingDetails: {
    name: string;
    phone: string;
    service: string;
    date: string;
    time: string;
    notes: string;
  };
  onConfirm?: () => void;
}

export function BookingModal({ isOpen, onClose, bookingDetails, onConfirm }: BookingModalProps) {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full mx-auto overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-black px-6 py-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">{t('booking.bookingDetails')}</h3>
            <button
              onClick={onClose}
              className="text-black/70 hover:text-black transition-colors"
              aria-label={t('booking.closeModal')}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-4">
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                {t('booking.nameLabel')}
              </label>
              <p className="text-base font-semibold">{bookingDetails.name}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                {t('booking.phone')}
              </label>
              <p className="text-base font-semibold">{bookingDetails.phone}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                {t('booking.serviceLabel')}
              </label>
              <p className="text-base font-semibold">{bookingDetails.service}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                {t('booking.dateLabel')}
              </label>
              <p className="text-base font-semibold">{bookingDetails.date}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                {t('booking.timeLabel')}
              </label>
              <p className="text-base font-semibold">{bookingDetails.time}</p>
            </div>
          </div>

          {/* Important Note */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-primary font-medium text-center">
              ⚠️ {t('booking.arrivalNote')}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-muted/30 px-6 py-4 border-t border-border flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-border rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium"
          >
            {t('booking.no')}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-primary text-black rounded-lg hover:bg-primary/80 transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <MessageCircle className="h-4 w-4" />
            {t('booking.yesConfirm')}
          </button>
        </div>
      </div>
    </div>
  );
}
