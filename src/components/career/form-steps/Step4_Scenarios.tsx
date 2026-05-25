import React from 'react';

interface Props {
  formData: any;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
}

const Step4_Scenarios: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">Scenario Questions</legend>

      <div className="mb-3">
        <label htmlFor="philosophy" className="form-label">
          What is your philosophy on early childhood education? *
        </label>
        <textarea
          className="form-control"
          id="philosophy"
          name="philosophy"
          rows={4}
          value={formData.philosophy || ''}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="curriculum_experience" className="form-label">
          Describe your experience with curriculum development and
          implementation. *
        </label>
        <textarea
          className="form-control"
          id="curriculum_experience"
          name="curriculum_experience"
          rows={4}
          value={formData.curriculum_experience || ''}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="mentoring_experience" className="form-label">
          How do you support and mentor teaching staff? *
        </label>
        <textarea
          className="form-control"
          id="mentoring_experience"
          name="mentoring_experience"
          rows={4}
          value={formData.mentoring_experience || ''}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="parent_situation" className="form-label">
          Describe a challenging situation with a parent and how you handled it.
          *
        </label>
        <textarea
          className="form-control"
          id="parent_situation"
          name="parent_situation"
          rows={4}
          value={formData.parent_situation || ''}
          onChange={handleChange}
          required
        ></textarea>
      </div>
    </fieldset>
  );
};

export default Step4_Scenarios;
