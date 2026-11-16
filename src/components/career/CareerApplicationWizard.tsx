'use client';

import { useEffect, useState } from 'react';
import Step1_PersonalInfo from './form-steps/Step1_PersonalInfo';
import Step2_ProfessionalBackground from './form-steps/Step2_ProfessionalBackground';
import Step3_Certifications from './form-steps/Step3_Certifications';
import Step4_Scenarios from './form-steps/Step4_Scenarios';
import Step5_FinalSteps from './form-steps/Step5_FinalSteps';
import ToddlerTeacher_Step1_PersonalInfo from './form-steps/ToddlerTeacher/Step1_PersonalInfo';
import ToddlerTeacher_Step2_ToddlerExperience from './form-steps/ToddlerTeacher/Step2_ToddlerExperience';
import ToddlerTeacher_Step3_ToddlerCertifications from './form-steps/ToddlerTeacher/Step3_ToddlerCertifications';
import ToddlerTeacher_Step4_CurriculumPlanning from './form-steps/ToddlerTeacher/Step4_CurriculumPlanning';
import {
  getCareerPositionIdFromTitle,
  getCareerPositionTitle,
  type CareerPositionId,
} from '@/lib/career/positions';
import {
  EMPTY_CAREER_APPLICATION,
  type CareerApplicationFormData,
} from '@/types/career-application-form';

const TOTAL_STEPS = 5;

interface CareerApplicationWizardProps {
  jobTitle: string;
  onSubmitted?: () => void;
}

async function uploadCareerFile(file: File): Promise<string> {
  const tokenResponse = await fetch('/api/career/upload-token', { method: 'POST' });
  const tokenResult = await tokenResponse.json();
  if (!tokenResponse.ok) {
    throw new Error(tokenResult.error || 'Unable to start file upload.');
  }

  const body = new FormData();
  body.append('file', file);

  const response = await fetch('/api/career/upload', {
    method: 'POST',
    headers: {
      'X-Career-Upload-Token': tokenResult.token as string,
    },
    body,
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || 'Upload failed');
  }

  return result.url as string;
}

export default function CareerApplicationWizard({
  jobTitle,
  onSubmitted,
}: CareerApplicationWizardProps) {
  const positionId =
    getCareerPositionIdFromTitle(jobTitle) ?? ('ece-center-director' as CareerPositionId);

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitMessage, setSubmitMessage] = useState('');
  const [formData, setFormData] = useState<CareerApplicationFormData>({
    ...EMPTY_CAREER_APPLICATION,
    job_title: jobTitle,
    position: positionId,
  });

  useEffect(() => {
    const id = getCareerPositionIdFromTitle(jobTitle);
    if (id) {
      setFormData((prev) => ({
        ...prev,
        job_title: jobTitle,
        position: id,
      }));
      setCurrentStep(1);
      setSubmitError('');
      setSubmitMessage('');
    }
  }, [jobTitle]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCertificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const existing = prev.licensed_child_care_type || [];
      if (checked) {
        return { ...prev, licensed_child_care_type: [...existing, value] };
      }
      return {
        ...prev,
        licensed_child_care_type: existing.filter((item) => item !== value),
      };
    });
  };

  const handleFileChange = (name: string, url: string) => {
    setFormData((prev) => ({ ...prev, [name]: url }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const sendApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || 'Failed to submit application.');
        return;
      }

      setSubmitMessage(result.message);
      setFormData({
        ...EMPTY_CAREER_APPLICATION,
        job_title: jobTitle,
        position: positionId,
      });
      setCurrentStep(1);
      onSubmitted?.();
    } catch {
      setSubmitError('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDirectorStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1_PersonalInfo formData={formData} handleChange={handleChange} />;
      case 2:
        return (
          <Step2_ProfessionalBackground
            formData={formData}
            handleChange={handleChange}
            handleCheckboxChange={handleCheckboxChange}
          />
        );
      case 3:
        return <Step3_Certifications formData={formData} handleChange={handleChange} />;
      case 4:
        return <Step4_Scenarios formData={formData} handleChange={handleChange} />;
      case 5:
        return (
          <Step5_FinalSteps
            formData={formData}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
            handleCertificationChange={handleCertificationChange}
            uploadFileToCloud={uploadCareerFile}
          />
        );
      default:
        return null;
    }
  };

  const renderToddlerTeacherStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ToddlerTeacher_Step1_PersonalInfo formData={formData} handleChange={handleChange} />
        );
      case 2:
        return (
          <ToddlerTeacher_Step2_ToddlerExperience
            formData={formData}
            handleChange={handleChange}
            handleCheckboxChange={handleCheckboxChange}
          />
        );
      case 3:
        return (
          <ToddlerTeacher_Step3_ToddlerCertifications
            formData={formData}
            handleChange={handleChange}
          />
        );
      case 4:
        return (
          <ToddlerTeacher_Step4_CurriculumPlanning
            formData={formData}
            handleChange={handleChange}
          />
        );
      case 5:
        return (
          <Step5_FinalSteps
            formData={formData}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
            handleCertificationChange={handleCertificationChange}
            uploadFileToCloud={uploadCareerFile}
          />
        );
      default:
        return null;
    }
  };

  const renderStep = () => {
    if (jobTitle === 'Lead Toddler Teacher') {
      return renderToddlerTeacherStep();
    }
    return renderDirectorStep();
  };

  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <div className="career-wizard card">
      <div className="card-header bg-white">
        <h3 className="h5 mb-0">Apply for: {getCareerPositionTitle(positionId)}</h3>
      </div>
      <div className="card-body">
        <div className="progress mb-4" style={{ height: 10 }}>
          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${progress}%` }}
            aria-valuenow={currentStep}
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
          />
        </div>
        <p className="text-center mb-3">
          Step {currentStep} of {TOTAL_STEPS}
        </p>

        {submitMessage && (
          <div className="alert alert-success" role="status">
            {submitMessage}
          </div>
        )}
        {submitError && (
          <div className="alert alert-danger" role="alert">
            {submitError}
          </div>
        )}

        <form onSubmit={sendApplication} id="careerMultiStepForm">
          {renderStep()}
        </form>
      </div>
      <div className="card-footer d-flex justify-content-between">
        <div>
          {currentStep > 1 && (
            <button type="button" className="btn btn-secondary" onClick={prevStep}>
              Previous
            </button>
          )}
        </div>
        <div>
          {currentStep < TOTAL_STEPS ? (
            <button type="button" className="btn btn-secondary" onClick={nextStep}>
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="btn"
              form="careerMultiStepForm"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
