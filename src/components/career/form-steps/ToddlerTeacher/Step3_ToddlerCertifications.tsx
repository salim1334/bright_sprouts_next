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

const ToddlerTeacher_Step3_ToddlerCertifications: React.FC<Props> = ({
  formData,
  handleChange,
}) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">
        Certifications & Qualifications
      </legend>

      <div className="mb-3">
        <label className="form-label">
          Do you hold a current Infant/Child CPR & First Aid Certification? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="infant_cpr_certified"
              id="infant_cpr_yes"
              value="Yes"
              checked={formData.infant_cpr_certified === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="infant_cpr_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="infant_cpr_certified"
              id="infant_cpr_no"
              value="No"
              checked={formData.infant_cpr_certified === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="infant_cpr_no">
              No
            </label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Has current First Aid/CPR certification? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="cpr_certified_radio"
              id="cpr_current_yes"
              value="Yes"
              checked={formData.cpr_certified_radio === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="cpr_current_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="cpr_certified_radio"
              id="cpr_current_no"
              value="No"
              checked={formData.cpr_certified_radio === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="cpr_current_no">
              No
            </label>
          </div>
        </div>
      </div>

      {(formData.infant_cpr_certified === 'Yes' ||
        formData.cpr_certified_radio === 'Yes') && (
        <div className="mb-3">
          <label htmlFor="cpr_expiration" className="form-label">
            CPR/First Aid Expiration Date
          </label>
          <input
            type="date"
            className="form-control"
            id="cpr_expiration"
            name="cpr_expiration"
            value={formData.cpr_expiration || ''}
            onChange={handleChange}
          />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">
          Are you familiar with Colorado Shines quality standards and licensing
          requirements? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="shines_certified"
              id="shines_yes"
              value="Yes"
              checked={formData.shines_certified === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="shines_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="shines_certified"
              id="shines_no"
              value="No"
              checked={formData.shines_certified === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="shines_no">
              No
            </label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Are you Early Childhood Teacher (ECT) qualified in Colorado? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="ect_or_director_qualified"
              id="ect_yes"
              value="Yes"
              checked={formData.ect_or_director_qualified === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="ect_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="ect_or_director_qualified"
              id="ect_no"
              value="No"
              checked={formData.ect_or_director_qualified === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="ect_no">
              No
            </label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="toddler_development_knowledge" className="form-label">
          Describe your knowledge of toddler development milestones (physical,
          cognitive, social-emotional) *
        </label>
        <textarea
          className="form-control"
          id="toddler_development_knowledge"
          name="toddler_development_knowledge"
          rows={4}
          value={formData.toddler_development_knowledge || ''}
          onChange={handleChange}
          required
          placeholder="Please describe your understanding of typical development for 18-36 month olds, including gross/fine motor skills, language development, social skills, potty training, etc."
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="behavioral_management_approach" className="form-label">
          How do you handle challenging behaviors in toddlers? *
        </label>
        <textarea
          className="form-control"
          id="behavioral_management_approach"
          name="behavioral_management_approach"
          rows={3}
          value={formData.behavioral_management_approach || ''}
          onChange={handleChange}
          required
          placeholder="Describe your approach to tantrums, biting, hitting, or other common toddler behaviors."
        ></textarea>
      </div>
    </fieldset>
  );
};

export default ToddlerTeacher_Step3_ToddlerCertifications;
