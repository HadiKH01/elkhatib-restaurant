import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBO4qDb2cRws0ZHT0H9NYWJUBqkFcF22l8",
  authDomain: "elkhatib-restaurant.firebaseapp.com",
  projectId: "elkhatib-restaurant",
  storageBucket: "elkhatib-restaurant.firebasestorage.app",
  messagingSenderId: "345025477088",
  appId: "1:345025477088:web:10c151090d98d47b68d385"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const analytics = getAnalytics(app);
export const database = getFirestore(app);

