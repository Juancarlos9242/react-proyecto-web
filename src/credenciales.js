import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAnw6cm48CWZ4UHr6vN9vq_fBhuGu_lKlc",
  authDomain: "proyecto-firebase-5dce0.firebaseapp.com",
  databaseURL: "https://proyecto-firebase-5dce0-default-rtdb.firebaseio.com",
  projectId: "proyecto-firebase-5dce0",
  storageBucket: "proyecto-firebase-5dce0.firebasestorage.app",
  messagingSenderId: "56783521224",
  appId: "1:56783521224:web:563083a2fa4e97d232acfd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);