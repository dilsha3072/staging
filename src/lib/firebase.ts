
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "salesflow-bkgxy",
  "appId": "1:1033975038569:web:f1c5a9309058f0e2bf18f8",
  "storageBucket": "salesflow-bkgxy.firebasestorage.app",
  "apiKey": "AIzaSyASF4QuV1fh-2pYzLanM6of-RRrXkE17BY",
  "authDomain": "salesflow-bkgxy.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "1033975038569"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
