// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFgXXa9W5kf5cOtw6p7lRivtqqg4SQgWw",
  authDomain: "ezsplit-ac6f0.firebaseapp.com",
  projectId: "ezsplit-ac6f0",
  storageBucket: "ezsplit-ac6f0.firebasestorage.app",
  messagingSenderId: "886654197144",
  appId: "1:886654197144:web:3c2eabebbb2602d5f25fed",
  measurementId: "G-00KVQNTHFL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);