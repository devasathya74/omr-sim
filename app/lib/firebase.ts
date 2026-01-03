import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Use environment variable in production, fallback for development
const FIREBASE_API_KEY = typeof process !== 'undefined' && process.env.FIREBASE_API_KEY
  ? process.env.FIREBASE_API_KEY
  : "AIzaSyDQYLPP6HDgyblCC13_wPik-LhIT6h0zr8";

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: "omrsheet-edca2.firebaseapp.com",
  projectId: "omrsheet-edca2",
  storageBucket: "omrsheet-edca2.firebasestorage.app",
  messagingSenderId: "692085753827",
  appId: "1:692085753827:web:b4163817b09b01698cc2d6",
  measurementId: "G-21CZBEXSZK"
};

const app = initializeApp(firebaseConfig);

// Initialize analytics only in browser environment
let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export { analytics };

export const APP_ID = 'omr-master-app';
export const ATTEMPTS_COLLECTION_PATH = `/artifacts/${APP_ID}/public/data/omr_attempts`;
