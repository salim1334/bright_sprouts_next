import React from 'react';

interface Props {
  formData: any;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  handleCheckboxChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Step2_ProfessionalBackground: React.FC<Props> = ({ formData, handleChange, handleCheckboxChange }) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">Professional Background</legend>

      <div className="mb-3">
        <label htmlFor="education" className="form-label">Highest Level of Education Completed *</label>
        <select className="form-select" id="education" name="education" value={formData.education || ''} onChange={handleChange} required>
          <option value="">Select...</option>
          <option value="High School Diploma/GED">High School Diploma/GED</option>
          <option value="Associate's Degree">Associate's Degree</option>
          <option value="Bachelor's Degree">Bachelor's Degree</option>
          <option value="Master's Degree">Master's Degree</option>
          <option value="Doctorate">Doctorate</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {formData.education === 'Other' && (
        <div className="mb-3">
          <label htmlFor="education_other" className="form-label">If other, please specify:</label>
          <input type="text" className="form-control" id="education_other" name="education_other" value={formData.education_other || ''} onChange={handleChange} />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Do you have at least 30 credits in Early Childhood Education (ECE)? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="ece_credits" id="ece_credits_yes" value="Yes" checked={formData.ece_credits === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="ece_credits_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="ece_credits" id="ece_credits_no" value="No" checked={formData.ece_credits === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="ece_credits_no">No</label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="experience_years" className="form-label">Years of Professional Experience in Early Childhood Settings *</label>
        <select className="form-select" id="experience_years" name="experience_years" value={formData.experience_years || ''} onChange={handleChange} required>
          <option value="">Select...</option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5-10">5-10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">What type of licensed child care center have you worked in, in Colorado? (Check all that apply)</label>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" name="licensed_child_care_type" value="Large" id="center_large" checked={formData.licensed_child_care_type?.includes('Large')} onChange={handleCheckboxChange} />
          <label className="form-check-label" htmlFor="center_large">Large</label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" name="licensed_child_care_type" value="Small" id="center_small" checked={formData.licensed_child_care_type?.includes('Small')} onChange={handleCheckboxChange} />
          <label className="form-check-label" htmlFor="center_small">Small</label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" name="licensed_child_care_type" value="Family Child Care Home" id="center_family" checked={formData.licensed_child_care_type?.includes('Family Child Care Home')} onChange={handleCheckboxChange} />
          <label className="form-check-label" htmlFor="center_family">Family Child Care Home</label>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="director_experience" className="form-label">Years of Director Experience *</label>
        <select className="form-select" id="director_experience" name="director_experience" value={formData.director_experience || ''} onChange={handleChange} required>
          <option value="">Select...</option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5+">5+ years</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Are you familiar with Colorado Shines quality standards and licensing requirements? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="shines_certified" id="shines_yes" value="Yes" checked={formData.shines_certified === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="shines_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="shines_certified" id="shines_no" value="No" checked={formData.shines_certified === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="shines_no">No</label>
          </div>
        </div>
      </div>
    </fieldset>
  );
};

export default Step2_ProfessionalBackground;
