// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA26-hcFRw_ELUp7AfK7_s32-nsTkLZrWE",
  authDomain: "pixel-scholar.firebaseapp.com",
  projectId: "pixel-scholar",
  storageBucket: "pixel-scholar.firebasestorage.app",
  messagingSenderId: "109602820363",
  appId: "1:109602820363:web:0de0299282e36fca90120e",
  measurementId: "G-JCGKY7NHK0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
