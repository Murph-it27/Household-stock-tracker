// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCk7PEgcvhzOn1i_oLBFpXJSRs8hqZxqjc",
  authDomain: "householdstocktracker-e4472.firebaseapp.com",
  projectId: "householdstocktracker-e4472",
  storageBucket: "householdstocktracker-e4472.firebasestorage.app",
  messagingSenderId: "1079899174755",
  appId: "1:1079899174755:web:fd0985e5b3407ed8074556",
  measurementId: "G-18F06EK64E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
