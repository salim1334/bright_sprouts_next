import React from 'react';
import type { CareerApplicationFormData } from '@/types/career-application-form';

interface Props {
  formData: CareerApplicationFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  handleFileChange: (name: string, url: string) => void;
  handleCertificationChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  uploadFileToCloud: (file: File) => Promise<string>;
}

const Step5_FinalSteps: React.FC<Props> = ({
  formData,
  handleChange,
  handleFileChange,
  handleCertificationChange,
  uploadFileToCloud,
}) => {
  return (
    <fieldset>
      <legend className="h5 border-bottom pb-2 mb-3">Final Steps</legend>

      <div className="mb-3">
        <label htmlFor="availability" className="form-label">
          What is your availability? (e.g., Full-time, Part-time, specific days)
          *
        </label>
        <input
          type="text"
          className="form-control"
          id="availability"
          name="availability"
          value={formData.availability || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="start_date" className="form-label">
          What is your desired start date? *
        </label>
        <input
          type="date"
          className="form-control"
          id="start_date"
          name="start_date"
          value={formData.start_date || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="salary_expectations" className="form-label">
          What are your salary expectations? *
        </label>
        <input
          type="text"
          className="form-control"
          id="salary_expectations"
          name="salary_expectations"
          value={formData.salary_expectations || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="additional_comments" className="form-label">
          Additional Comments
        </label>
        <textarea
          className="form-control"
          id="additional_comments"
          name="additional_comments"
          rows={4}
          value={formData.additional_comments || ''}
          onChange={handleChange}
        ></textarea>
      </div>

      <div className="mb-3">
        <label className="form-label">Upload Resume *</label>
        <input
          type="file"
          className="form-control"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) {
              // Show loading message
              handleFileChange('resume_url', 'Uploading...');

              try {
                // Upload to Filestack
                const uploadUrl =
                  (await uploadFileToCloud?.(file)) || `File: ${file.name}`;
                handleFileChange('resume_url', uploadUrl);
              } catch (error) {
                console.error('Upload failed:', error);
                handleFileChange(
                  'resume_url',
                  `File: ${file.name} (upload failed)`
                );
              }
            }
          }}
        />

        {formData.resume_url && (
          <p className="mt-2 text-success small">
            {formData.resume_url === 'Uploading...' ? (
              '⏳ Uploading resume...'
            ) : formData.resume_url.startsWith('http') ? (
              <>
                ✓ Resume uploaded successfully!{' '}
                <a
                  href={formData.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Resume
                </a>
              </>
            ) : (
              `✓ Resume Selected: ${formData.resume_url}`
            )}
          </p>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Upload Cover Letter</label>
        <input
          type="file"
          className="form-control"
          accept="application/pdf"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) {
              // Show loading message
              handleFileChange('cover_letter_url', 'Uploading...');

              try {
                // Upload to Filestack
                const uploadUrl =
                  (await uploadFileToCloud?.(file)) || `File: ${file.name}`;
                handleFileChange('cover_letter_url', uploadUrl);
              } catch (error) {
                console.error('Upload failed:', error);
                handleFileChange(
                  'cover_letter_url',
                  `File: ${file.name} (upload failed)`
                );
              }
            }
          }}
        />
        {formData.cover_letter_url && (
          <p className="mt-2 text-success small">
            {formData.cover_letter_url === 'Uploading...' ? (
              '⏳ Uploading cover letter...'
            ) : formData.cover_letter_url.startsWith('http') ? (
              <>
                ✓ Cover letter uploaded successfully!{' '}
                <a
                  href={formData.cover_letter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Cover Letter
                </a>
              </>
            ) : (
              `✓ Cover Letter Selected: ${formData.cover_letter_url}`
            )}
          </p>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="how_did_you_hear" className="form-label">
          How did you hear about this position? *
        </label>
        <input
          type="text"
          className="form-control"
          id="how_did_you_hear"
          name="how_did_you_hear"
          value={formData.how_did_you_hear || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-check mb-3">
        <input
          className="form-check-input"
          type="checkbox"
          id="certification"
          name="certification"
          checked={formData.certification || false}
          onChange={handleCertificationChange}
          required
        />
        <label className="form-check-label" htmlFor="certification">
          I certify that all information provided is accurate. *
        </label>
      </div>
    </fieldset>
  );
};

export default Step5_FinalSteps;
