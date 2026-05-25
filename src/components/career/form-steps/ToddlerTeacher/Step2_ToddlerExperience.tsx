import React from 'react';
import type { CareerApplicationFormData } from '@/types/career-application-form';

interface Props {
  formData: CareerApplicationFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  handleCheckboxChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ToddlerTeacher_Step2_ToddlerExperience: React.FC<Props> = ({
  formData,
  handleChange,
  handleCheckboxChange,
}) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">
        Toddler Development & Experience
      </legend>

      <div className="mb-3">
        <label htmlFor="education" className="form-label">
          Highest Level of Education Completed *
        </label>
        <select
          className="form-select"
          id="education"
          name="education"
          value={formData.education || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select...</option>
          <option value="High School Diploma/GED">
            High School Diploma/GED
          </option>
          <option value="Associate's Degree">Associate's Degree</option>
          <option value="Bachelor's Degree">Bachelor's Degree</option>
          <option value="Master's Degree">Master's Degree</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {formData.education === 'Other' && (
        <div className="mb-3">
          <label htmlFor="education_other" className="form-label">
            If other, please specify:
          </label>
          <input
            type="text"
            className="form-control"
            id="education_other"
            name="education_other"
            value={formData.education_other || ''}
            onChange={handleChange}
          />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">
          Do you have at least 30 credits in Early Childhood Education (ECE)? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="ece_credits"
              id="ece_credits_yes"
              value="Yes"
              checked={formData.ece_credits === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="ece_credits_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="ece_credits"
              id="ece_credits_no"
              value="No"
              checked={formData.ece_credits === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="ece_credits_no">
              No
            </label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="toddler_experience_years" className="form-label">
          Years of Experience Specifically with Toddlers (18-36 months) *
        </label>
        <select
          className="form-select"
          id="toddler_experience_years"
          name="toddler_experience_years"
          value={formData.toddler_experience_years || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select...</option>
          <option value="0-1">0-1 years</option>
          <option value="1-2">1-2 years</option>
          <option value="2-3">2-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5+">5+ years</option>
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="experience_years" className="form-label">
          Total Years of Professional Experience in Early Childhood Settings *
        </label>
        <select
          className="form-select"
          id="experience_years"
          name="experience_years"
          value={formData.experience_years || ''}
          onChange={handleChange}
          required
        >
          <option value="">Select...</option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5-10">5-10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">
          What type of childcare settings have you worked in? (Check all that
          apply)
        </label>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="licensed_child_care_type"
            value="Licensed Daycare Center"
            id="center_licensed"
            checked={formData.licensed_child_care_type?.includes(
              'Licensed Daycare Center'
            )}
            onChange={handleCheckboxChange}
          />
          <label className="form-check-label" htmlFor="center_licensed">
            Licensed Daycare Center
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="licensed_child_care_type"
            value="Preschool"
            id="center_preschool"
            checked={formData.licensed_child_care_type?.includes('Preschool')}
            onChange={handleCheckboxChange}
          />
          <label className="form-check-label" htmlFor="center_preschool">
            Preschool
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="licensed_child_care_type"
            value="Family Child Care Home"
            id="center_family"
            checked={formData.licensed_child_care_type?.includes(
              'Family Child Care Home'
            )}
            onChange={handleCheckboxChange}
          />
          <label className="form-check-label" htmlFor="center_family">
            Family Child Care Home
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="licensed_child_care_type"
            value="Head Start Program"
            id="center_headstart"
            checked={formData.licensed_child_care_type?.includes(
              'Head Start Program'
            )}
            onChange={handleCheckboxChange}
          />
          <label className="form-check-label" htmlFor="center_headstart">
            Head Start Program
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            name="licensed_child_care_type"
            value="Nanny/Private Care"
            id="center_nanny"
            checked={formData.licensed_child_care_type?.includes(
              'Nanny/Private Care'
            )}
            onChange={handleCheckboxChange}
          />
          <label className="form-check-label" htmlFor="center_nanny">
            Nanny/Private Care
          </label>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Have you led or mentored other teachers/assistants? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="leadership_experience"
              id="leadership_yes"
              value="Yes"
              checked={formData.leadership_experience === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="leadership_yes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="leadership_experience"
              id="leadership_no"
              value="No"
              checked={formData.leadership_experience === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="leadership_no">
              No
            </label>
          </div>
        </div>
      </div>

      {formData.leadership_experience === 'Yes' && (
        <div className="mb-3">
          <label htmlFor="leadership_details" className="form-label">
            Please describe your leadership/mentoring experience:
          </label>
          <textarea
            className="form-control"
            id="leadership_details"
            name="leadership_details"
            rows={3}
            value={formData.leadership_details || ''}
            onChange={handleChange}
          ></textarea>
        </div>
      )}
    </fieldset>
  );
};

export default ToddlerTeacher_Step2_ToddlerExperience;
