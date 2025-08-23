import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {

  apiKey: "AIzaSyBSXUF2PQAuVSwJWvr2_FN9VbNtA0z4Z9E",
  authDomain: "prepwise-7a418.firebaseapp.com",
  projectId: "prepwise-7a418",
  storageBucket: "prepwise-7a418.firebasestorage.app",
  messagingSenderId: "601112838414",
  appId: "1:601112838414:web:714ad7b49a7b705b85975f",
  measurementId: "G-YJWWGR8T9W"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);