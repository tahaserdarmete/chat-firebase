// Import the functions you need from the SDKs you need
import {initializeApp} from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-cUv2OAqGvKx44uOUBQwaNfcCGoOwgK0",
  authDomain: "test-75830.firebaseapp.com",
  projectId: "test-75830",
  storageBucket: "test-75830.firebasestorage.app",
  messagingSenderId: "373754035351",
  appId: "1:373754035351:web:d34e8afb590fb9038b7dd2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth servisinin referansını al
export const auth = getAuth(app);

// google sağlayıcının kurulumu
export const provider = new GoogleAuthProvider();

// firestore servisinin referansını al
export const db = getFirestore(app);
