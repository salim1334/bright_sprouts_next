import type { CareerPositionId } from '@/lib/career/positions';
import type { CareerApplicationFormData } from '@/types/career-application-form';

export interface CareerApplication {
  id: string;
  position: CareerPositionId;
  positionLabel: string;
  status: 'new' | 'reviewed';
  createdAt: string;
  data: CareerApplicationFormData;
}

export type CareerApplicationInput = CareerApplicationFormData;
