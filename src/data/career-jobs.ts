export interface CareerJob {
  title: string;
  details: string;
  type: string;
  salary: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerJobs: CareerJob[] = [
  {
    title: 'ECE Center Director',
    details: '',
    type: 'Full-Time',
    salary: '$45,760 - $60,320 Annually',
    overview:
      "Lead our center's operations, ensuring quality education and care for all children while managing staff, curriculum, and regulatory compliance.",
    responsibilities: [
      'Establish quality vision and manage adherence to state regulations',
      'Develop educational curriculum and collaborate with staff',
      'Oversee office functions including payroll and human resources',
      'Maintain positive relationships with families and community',
    ],
    requirements: [
      "Bachelor's/Master's in Early Childhood Education (30+ ECE credits)",
      '3+ years supervisory experience',
      '5+ years direct ECE experience (8 weeks to 3 years)',
      'CPR/First Aid certification',
    ],
  },
  {
    title: 'Lead Toddler Teacher',
    details: 'Ages 18-36 Months',
    type: 'Full-Time',
    salary: '$41,600 - $52,000 Annually',
    overview:
      'Create nurturing, engaging environments for toddlers through play-based learning, fostering independence and preschool readiness.',
    responsibilities: [
      'Develop age-appropriate curriculum for toddler development',
      'Plan preschool readiness activities and STEM exploration',
      'Maintain daily communication with parents',
      'Lead and mentor assistant teachers',
    ],
    requirements: [
      "Associate's in ECE (30+ ECE credits), Bachelor's preferred",
      '3+ years experience with toddlers (18 months - 3 years)',
      'Strong understanding of toddler development',
      'CPR/First Aid certification',
    ],
  },
  {
    title: 'Teacher (Infants/Toddlers)',
    details: '',
    type: 'Full-Time',
    salary: '$18-22/hour',
    overview:
      'Develop cohesive teaching teams while coordinating curriculum and managing day-to-day classroom activities for our youngest learners.',
    responsibilities: [
      'Coordinate and implement educational curriculum',
      'Plan individual and group age-appropriate activities',
      'Maintain frequent communication with parents',
      'Supervise teacher assistants and volunteers',
    ],
    requirements: [
      "Associate's in ECE or related field (30+ ECE credits)",
      '2+ years professional childcare experience',
      'Strong communication and leadership skills',
      'CPR/First Aid certification',
    ],
  },
  {
    title: 'Intermediate Elementary Teacher',
    details: 'Ages 6-10 Years',
    type: 'Full-Time',
    salary: '$52,000 - $68,000 Annually',
    overview:
      'Create innovative learning environments for elementary students, integrating traditional academics with STEM, arts, and social-emotional learning.',
    responsibilities: [
      'Develop comprehensive curriculum for grades 1-4',
      'Create project-based learning experiences',
      'Maintain small class sizes with personalized attention',
      'Foster family and community partnerships',
    ],
    requirements: [
      "Bachelor's in Elementary Education, Master's preferred",
      'Valid Colorado Elementary Teaching License (K-6)',
      '3+ years elementary classroom experience',
      'Experience with project-based learning',
    ],
  },
];
