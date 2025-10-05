// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUviWdtPfbdpws-HNCQB5ZoiKgQYXHJeQ",
  authDomain: "easypick-9bfdf.firebaseapp.com",
  projectId: "easypick-9bfdf",
  storageBucket: "easypick-9bfdf.firebasestorage.app",
  messagingSenderId: "799970106677",
  appId: "1:799970106677:web:9b54d4d38fdd45e575007c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)