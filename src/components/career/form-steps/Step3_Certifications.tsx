import React from 'react';

interface Props {
  formData: any;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const Step3_Certifications: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">Certifications & Qualifications</legend>

      <div className="mb-3">
        <label className="form-label">Are you Early Childhood Teacher (ECT) or Director qualified in Colorado? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="ect_or_director_qualified" id="ect_yes" value="Yes" checked={formData.ect_or_director_qualified === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="ect_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="ect_or_director_qualified" id="ect_no" value="No" checked={formData.ect_or_director_qualified === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="ect_no">No</label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Do you have a PDIS Credential? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="pdis_credential" id="pdis_yes" value="Yes" checked={formData.pdis_credential === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="pdis_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="pdis_credential" id="pdis_no" value="No" checked={formData.pdis_credential === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="pdis_no">No</label>
          </div>
        </div>
      </div>
      
      {formData.pdis_credential === 'Yes' && (
        <div className="mb-3">
          <label htmlFor="pdis_level" className="form-label">If yes, please specify your PDIS level:</label>
          <input type="text" className="form-control" id="pdis_level" name="pdis_level" value={formData.pdis_level || ''} onChange={handleChange} />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Do you hold a current Infant/Child CPR & First Aid Certification? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="infant_cpr_certified" id="infant_cpr_yes" value="Yes" checked={formData.infant_cpr_certified === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="infant_cpr_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="infant_cpr_certified" id="infant_cpr_no" value="No" checked={formData.infant_cpr_certified === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="infant_cpr_no">No</label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Has current First Aid/CPR certification? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="cpr_certified_radio" id="cpr_certified_yes" value="Yes" checked={formData.cpr_certified_radio === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="cpr_certified_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="cpr_certified_radio" id="cpr_certified_no" value="No" checked={formData.cpr_certified_radio === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="cpr_certified_no">No</label>
          </div>
        </div>
      </div>

      {formData.infant_cpr_certified === 'Yes' && (
        <div className="mb-3">
          <label htmlFor="cpr_expiration" className="form-label">If yes, what is the expiration date?</label>
          <input type="date" className="form-control" id="cpr_expiration" name="cpr_expiration" value={formData.cpr_expiration || ''} onChange={handleChange} />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Are you willing to complete a background check upon hire? *</label>
        <div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="background_check" id="background_check_yes" value="Yes" checked={formData.background_check === 'Yes'} onChange={handleChange} required />
            <label className="form-check-label" htmlFor="background_check_yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="background_check" id="background_check_no" value="No" checked={formData.background_check === 'No'} onChange={handleChange} />
            <label className="form-check-label" htmlFor="background_check_no">No</label>
          </div>
        </div>
      </div>

    </fieldset>
  );
};

export default Step3_Certifications;
