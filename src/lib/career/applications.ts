import { getAdminFirestore, isFirebaseAdminConfigured } from '@/lib/firebase/admin';
import { getCareerPositionLabel, isCareerPositionId } from '@/lib/career/positions';
import type { CareerApplication, CareerApplicationInput } from '@/types/career-application';

const COLLECTION = 'careerApplications';

export async function createCareerApplication(
  input: CareerApplicationInput,
): Promise<CareerApplication> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  if (!isCareerPositionId(input.position)) {
    throw new Error('Invalid position.');
  }

  if (!input.fullName?.trim() || !input.email?.trim() || !input.phone?.trim()) {
    throw new Error('Missing required applicant information.');
  }

  if (!input.resume_url?.trim()) {
    throw new Error('Resume is required.');
  }

  if (!input.certification) {
    throw new Error('Certification must be accepted.');
  }

  const db = getAdminFirestore();
  const docRef = db.collection(COLLECTION).doc();
  const createdAt = new Date().toISOString();
  const position = input.position;

  const application: Omit<CareerApplication, 'id'> = {
    position,
    positionLabel: getCareerPositionLabel(position),
    status: 'new',
    createdAt,
    data: {
      ...input,
      job_title: input.job_title || getCareerPositionLabel(position),
      position,
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
    },
  };

  await docRef.set(application);

  return { id: docRef.id, ...application };
}

export async function listCareerApplications(): Promise<CareerApplication[]> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  const snapshot = await db
    .collection(COLLECTION)
    .orderBy('createdAt', 'desc')
    .limit(200)
    .get();

  return snapshot.docs.map((doc) => {
    const raw = doc.data() as Partial<CareerApplication> & {
      fullName?: string;
      email?: string;
      phone?: string;
      motivation?: string;
    };

    if (raw.data) {
      return { id: doc.id, ...raw } as CareerApplication;
    }

    return {
      id: doc.id,
      position: raw.position ?? 'ece-center-director',
      positionLabel: raw.positionLabel ?? 'Unknown',
      status: raw.status ?? 'new',
      createdAt: raw.createdAt ?? new Date().toISOString(),
      data: {
        job_title: raw.positionLabel ?? '',
        position: raw.position ?? 'ece-center-director',
        date: raw.createdAt ?? '',
        fullName: raw.fullName ?? '',
        email: raw.email ?? '',
        phone: raw.phone ?? '',
        address: '',
        eligible_to_work: '',
        sponsorship: '',
        education: '',
        education_other: '',
        ece_credits: '',
        experience_years: '',
        licensed_child_care_type: [],
        motivation: raw.motivation ?? '',
        availability: '',
        start_date: '',
        salary_expectations: '',
        additional_comments: '',
        resume_url: '',
        cover_letter_url: '',
        how_did_you_hear: '',
        certification: true,
      },
    };
  });
}

export async function updateCareerApplicationStatus(
  id: string,
  status: CareerApplication['status'],
): Promise<void> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error('Firebase Admin is not configured.');
  }

  const db = getAdminFirestore();
  await db.collection(COLLECTION).doc(id).update({ status });
}
