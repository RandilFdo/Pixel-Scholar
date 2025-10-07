// Import the functions you need from the SDKs you need
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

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
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Export for use in other files
window.firebaseAuth = auth;
window.firebaseDb = db;
window.firebaseApp = app;
window.firebaseAnalytics = analytics;

// Export functions
window.createUserWithEmailAndPassword = createUserWithEmailAndPassword;
window.signInWithEmailAndPassword = signInWithEmailAndPassword;
window.setDoc = setDoc;
window.getDoc = getDoc;
window.doc = doc;
