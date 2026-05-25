import React from 'react';
import type { CareerApplicationFormData } from '@/types/career-application-form';

interface Props {
  formData: CareerApplicationFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
}

const ToddlerTeacher_Step4_CurriculumPlanning: React.FC<Props> = ({
  formData,
  handleChange,
}) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">
        Curriculum Planning & Teaching Scenarios
      </legend>

      <div className="mb-3">
        <label htmlFor="curriculum_planning_experience" className="form-label">
          Describe your experience with curriculum planning for toddlers *
        </label>
        <textarea
          className="form-control"
          id="curriculum_planning_experience"
          name="curriculum_planning_experience"
          rows={4}
          value={formData.curriculum_planning_experience || ''}
          onChange={handleChange}
          required
          placeholder="Include experience with age-appropriate activities, lesson planning, developmental domains (cognitive, physical, social-emotional, language), and any specific curricula you've used (e.g., Creative Curriculum, HighScope, etc.)"
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="parent_communication_style" className="form-label">
          How do you communicate with parents about their toddler's development
          and daily activities? *
        </label>
        <textarea
          className="form-control"
          id="parent_communication_style"
          name="parent_communication_style"
          rows={3}
          value={formData.parent_communication_style || ''}
          onChange={handleChange}
          required
          placeholder="Describe your approach to daily reports, parent conferences, handling concerns, celebrating milestones, etc."
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="mentoring_experience" className="form-label">
          Describe your experience mentoring assistant teachers or new staff *
        </label>
        <textarea
          className="form-control"
          id="mentoring_experience"
          name="mentoring_experience"
          rows={3}
          value={formData.mentoring_experience || ''}
          onChange={handleChange}
          required
          placeholder="As a Lead Teacher, you'll mentor assistant teachers. Describe your experience training staff, providing feedback, and supporting professional development."
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="form-label h6">Toddler Teaching Scenarios</label>
        <p className="text-muted small">
          Please describe how you would handle these common toddler situations:
        </p>

        <div className="mb-3">
          <label htmlFor="potty_training_scenario" className="form-label">
            Scenario 1: A toddler is struggling with potty training and having
            frequent accidents. How would you support them?
          </label>
          <textarea
            className="form-control"
            id="potty_training_scenario"
            name="potty_training_scenario"
            rows={3}
            value={formData.potty_training_scenario || ''}
            onChange={handleChange}
            placeholder="Describe your approach to supporting potty training, working with parents, maintaining dignity, etc."
          ></textarea>
        </div>

        <div className="mb-3">
          <label
            htmlFor="transition_difficulty_scenario"
            className="form-label"
          >
            Scenario 2: A toddler has difficulty with transitions (cleanup time,
            leaving the playground, etc.). What strategies would you use?
          </label>
          <textarea
            className="form-control"
            id="transition_difficulty_scenario"
            name="transition_difficulty_scenario"
            rows={3}
            value={formData.transition_difficulty_scenario || ''}
            onChange={handleChange}
            placeholder="Describe specific strategies for helping toddlers with transitions, visual cues, routines, etc."
          ></textarea>
        </div>

        <div className="mb-3">
          <label htmlFor="language_development_scenario" className="form-label">
            Scenario 3: How would you support a toddler who is not yet speaking
            in two-word phrases?
          </label>
          <textarea
            className="form-control"
            id="language_development_scenario"
            name="language_development_scenario"
            rows={3}
            value={formData.language_development_scenario || ''}
            onChange={handleChange}
            placeholder="Describe strategies for supporting language development, when to refer to specialists, etc."
          ></textarea>
        </div>
      </div>
    </fieldset>
  );
};

export default ToddlerTeacher_Step4_CurriculumPlanning;
