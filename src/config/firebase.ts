import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAvl8KBmKWKbyUDbUNJ6QhE9EttTob9ZqM",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bahthy-2b085.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bahthy-2b085",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bahthy-2b085.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "696576653508",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:696576653508:web:c88b1cf7ac8cf9249d3191",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-YG1LSLG072"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const OWNER_UID = "2iITWpzO5UTqNBYKGkyBdeLGtxz2";
