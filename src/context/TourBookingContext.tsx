'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import TourBookingModal from '@/components/sections/TourBookingModal';

const TOUR_HASH = '#tour-booking';

interface TourBookingContextValue {
  openTourModal: () => void;
  closeTourModal: () => void;
  isTourModalOpen: boolean;
}

const TourBookingContext = createContext<TourBookingContextValue | null>(null);

export function isTourBookingLink(link: string): boolean {
  const normalized = link.trim().toLowerCase();
  return (
    normalized === TOUR_HASH ||
    normalized === 'tour-booking' ||
    normalized.endsWith(TOUR_HASH) ||
    normalized === '#contact'
  );
}

export function TourBookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openTourModal = useCallback(() => setOpen(true), []);
  const closeTourModal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash.toLowerCase() === TOUR_HASH) {
        setOpen(true);
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
      }
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  return (
    <TourBookingContext.Provider
      value={{ openTourModal, closeTourModal, isTourModalOpen: open }}
    >
      {children}
      <TourBookingModal open={open} onClose={closeTourModal} />
    </TourBookingContext.Provider>
  );
}

export function useTourBooking(): TourBookingContextValue {
  const ctx = useContext(TourBookingContext);
  if (!ctx) {
    throw new Error('useTourBooking must be used within TourBookingProvider');
  }
  return ctx;
}
