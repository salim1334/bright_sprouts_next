export interface TourBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  childAge: string;
  notes: string;
  status: 'new' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface TourBookingInput {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  childAge: string;
  notes: string;
}
