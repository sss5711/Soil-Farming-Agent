// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAApxlwxiVxuCRNjHGvZePiuJKD7X3TYXs",
  authDomain: "soil-farming-agent-d2bb5.firebaseapp.com",
  projectId: "soil-farming-agent-d2bb5",
  storageBucket: "soil-farming-agent-d2bb5.firebasestorage.app",
  messagingSenderId: "298043153450",
  appId: "1:298043153450:web:ff9f139dd2410285863753",
  measurementId: "G-V2F42HRJR0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);