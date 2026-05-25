export const CAREER_POSITIONS = [
  {
    id: 'ece-center-director',
    title: 'ECE Center Director',
    label: 'ECE Center Director',
  },
  {
    id: 'lead-toddler-teacher',
    title: 'Lead Toddler Teacher',
    label: 'Lead Toddler Teacher',
  },
  {
    id: 'teacher-infants-toddlers',
    title: 'Teacher (Infants/Toddlers)',
    label: 'Teacher (Infants/Toddlers)',
  },
  {
    id: 'intermediate-elementary-teacher',
    title: 'Intermediate Elementary Teacher',
    label: 'Intermediate Elementary Teacher',
  },
] as const;

export type CareerPositionId = (typeof CAREER_POSITIONS)[number]['id'];

export function isCareerPositionId(value: string): value is CareerPositionId {
  return CAREER_POSITIONS.some((position) => position.id === value);
}

export function getCareerPositionLabel(id: CareerPositionId): string {
  return CAREER_POSITIONS.find((position) => position.id === id)?.title ?? id;
}

export function getCareerPositionIdFromTitle(title: string): CareerPositionId | null {
  const match = CAREER_POSITIONS.find((position) => position.title === title);
  return match?.id ?? null;
}

export function getCareerPositionTitle(id: CareerPositionId): string {
  return getCareerPositionLabel(id);
}
