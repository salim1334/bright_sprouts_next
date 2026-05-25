/**
 * Seed Firestore with default site content.
 * Usage: npm run seed
 * Requires FIREBASE_* env vars in .env.local (see .env.example).
 */
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnvFile() {
  try {
    const envPath = join(__dirname, '..', '.env.local');
    const raw = readFileSync(envPath, 'utf8');
    for (const line of raw.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      value = value.replace(/\\n/g, '\n');
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // .env.local is optional if vars are already exported
  }
}

function loadServiceAccountFromJson() {
  const jsonPath =
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
    process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (!jsonPath) return null;

  try {
    const serviceAccount = JSON.parse(readFileSync(jsonPath, 'utf8'));
    return {
      projectId: serviceAccount.project_id,
      clientEmail: serviceAccount.client_email,
      privateKey: serviceAccount.private_key,
    };
  } catch (error) {
    console.error(`Failed to read service account JSON at ${jsonPath}:`, error.message);
    process.exit(1);
  }
}

loadEnvFile();

const fromJson = loadServiceAccountFromJson();
const projectId = fromJson?.projectId || process.env.FIREBASE_PROJECT_ID;
const clientEmail = fromJson?.clientEmail || process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = fromJson?.privateKey || process.env.FIREBASE_PRIVATE_KEY;

if (!projectId || !clientEmail || !privateKey) {
  console.error('Missing Firebase Admin credentials.');
  console.error('Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY');
  console.error('Or set FIREBASE_SERVICE_ACCOUNT_PATH to your downloaded JSON key file.');
  process.exit(1);
}

if (!clientEmail.includes('iam.gserviceaccount.com')) {
  console.error('Invalid FIREBASE_CLIENT_EMAIL.');
  console.error(
    'Use the service account email from Firebase Console → Project settings → Service accounts → Generate new private key.'
  );
  console.error('It looks like: firebase-adminsdk-xxxxx@YOUR_PROJECT.iam.gserviceaccount.com');
  console.error(`You currently have: ${clientEmail}`);
  process.exit(1);
}

const defaultContent = JSON.parse(
  readFileSync(join(__dirname, 'default-site-content.json'), 'utf8')
);

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: privateKey.replace(/\\n/g, '\n'),
    }),
  });
}

const db = getFirestore();

try {
  await db.doc('siteContent/main').set(
    { ...defaultContent, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  console.log('Seeded siteContent/main with default content.');
} catch (error) {
  if (error.code === 5 || `${error.message}`.includes('NOT_FOUND')) {
    console.error('Firestore database not found for project:', projectId);
    console.error('');
    console.error('You do NOT need to create a collection manually.');
    console.error('You DO need to create the Firestore database first:');
    console.error('  1. Open https://console.firebase.google.com');
    console.error(`  2. Select project: ${projectId}`);
    console.error('  3. Go to Build → Firestore Database');
    console.error('  4. Click "Create database"');
    console.error('  5. Choose a region (e.g. us-central) and finish setup');
    console.error('  6. Run: npm run seed');
    process.exit(1);
  }
  throw error;
}
