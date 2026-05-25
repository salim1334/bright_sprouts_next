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

const ToddlerTeacher_Step1_PersonalInfo: React.FC<Props> = ({
  formData,
  handleChange,
}) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">
        Personal Information
      </legend>

      <div className="mb-3" style={{ display: 'none' }}>
        <label htmlFor="date" className="form-label">
          Date
        </label>
        <input
          type="date"
          className="form-control"
          id="date"
          name="date"
          value={formData.date || new Date().toISOString().split('T')[0]}
          onChange={handleChange}
          readOnly
        />
      </div>

      <div className="mb-3">
        <label htmlFor="fullName" className="form-label">
          Full Name *
        </label>
        <input
          type="text"
          className="form-control"
          id="fullName"
          name="fullName"
          value={formData.fullName || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email Address *
        </label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={formData.email || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="phone" className="form-label">
          Phone Number *
        </label>
        <input
          type="tel"
          className="form-control"
          id="phone"
          name="phone"
          value={formData.phone || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="address" className="form-label">
          Current Address (City, State, ZIP) *
        </label>
        <input
          type="text"
          className="form-control"
          id="address"
          name="address"
          value={formData.address || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Are you legally eligible to work in the U.S.? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="eligible_to_work"
              id="eligibleYes"
              value="Yes"
              checked={formData.eligible_to_work === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="eligibleYes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="eligible_to_work"
              id="eligibleNo"
              value="No"
              checked={formData.eligible_to_work === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="eligibleNo">
              No
            </label>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Will you now or in the future require sponsorship? *
        </label>
        <div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="sponsorship"
              id="sponsorshipYes"
              value="Yes"
              checked={formData.sponsorship === 'Yes'}
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="sponsorshipYes">
              Yes
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="sponsorship"
              id="sponsorshipNo"
              value="No"
              checked={formData.sponsorship === 'No'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="sponsorshipNo">
              No
            </label>
          </div>
        </div>
      </div>
    </fieldset>
  );
};

export default ToddlerTeacher_Step1_PersonalInfo;
