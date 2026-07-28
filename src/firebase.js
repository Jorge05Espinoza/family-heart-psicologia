import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAsJFWPbB4B0hDhsUZcbH88HRpdx9qNiDc",
  authDomain: "family-heart-ee0a8.firebaseapp.com",
  projectId: "family-heart-ee0a8",
  storageBucket: "family-heart-ee0a8.firebasestorage.app",
  messagingSenderId: "225937713527",
  appId: "1:225937713527:web:85697fcea11c16ec819972"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);