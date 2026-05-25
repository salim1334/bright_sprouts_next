import type { CareerPositionId } from '@/lib/career/positions';

export interface CareerApplicationFormData {
  job_title: string;
  position: CareerPositionId;
  date: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  eligible_to_work: string;
  sponsorship: string;
  education: string;
  education_other: string;
  ece_credits: string;
  experience_years: string;
  licensed_child_care_type: string[];

  director_experience?: string;
  shines_certified?: string;
  ect_or_director_qualified?: string;
  pdis_credential?: string;
  pdis_level?: string;
  infant_cpr_certified?: string;
  cpr_certified_radio?: string;
  cpr_expiration?: string;
  background_check?: string;
  philosophy?: string;
  curriculum_experience?: string;
  mentoring_experience?: string;
  parent_situation?: string;

  toddler_experience_years?: string;
  leadership_experience?: string;
  leadership_details?: string;
  toddler_development_knowledge?: string;
  curriculum_planning_experience?: string;
  parent_communication_style?: string;
  behavioral_management_approach?: string;
  potty_training_scenario?: string;
  transition_difficulty_scenario?: string;
  language_development_scenario?: string;

  infant_experience_years?: string;
  infant_safety_training?: string;
  feeding_experience?: string;
  diaper_changing_comfort?: string;
  developmental_milestones_knowledge?: string;

  teaching_license?: string;
  license_state?: string;
  license_expiration?: string;
  elementary_subjects?: string[];
  classroom_management_style?: string;
  project_based_learning_experience?: string;
  academic_assessment_experience?: string;

  availability: string;
  start_date: string;
  salary_expectations: string;
  additional_comments: string;
  resume_url: string;
  cover_letter_url: string;
  how_did_you_hear: string;
  certification: boolean;
}

export const EMPTY_CAREER_APPLICATION: CareerApplicationFormData = {
  job_title: '',
  position: 'ece-center-director',
  date: new Date().toISOString().split('T')[0],
  fullName: '',
  email: '',
  phone: '',
  address: '',
  eligible_to_work: '',
  sponsorship: '',
  education: '',
  education_other: '',
  ece_credits: '',
  experience_years: '',
  licensed_child_care_type: [],
  director_experience: '',
  shines_certified: '',
  ect_or_director_qualified: '',
  pdis_credential: '',
  pdis_level: '',
  infant_cpr_certified: '',
  cpr_certified_radio: '',
  cpr_expiration: '',
  background_check: '',
  philosophy: '',
  curriculum_experience: '',
  mentoring_experience: '',
  parent_situation: '',
  availability: '',
  start_date: '',
  salary_expectations: '',
  additional_comments: '',
  resume_url: '',
  cover_letter_url: '',
  how_did_you_hear: '',
  certification: false,
};
