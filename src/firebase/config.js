// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbepFcommKaD1fDymaogLClSdNWc6_oDc",
  authDomain: "ride-share-a085f.firebaseapp.com",
  projectId: "ride-share-a085f",
  storageBucket: "ride-share-a085f.firebasestorage.app",
  messagingSenderId: "841042212422",
  appId: "1:841042212422:web:a251acde967485f44d3c47",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;
