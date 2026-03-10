import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace with your actual Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyCDKghkXLK4U90E2aLAqlzlQj3vjA8DtIo",
    authDomain: "khaadi-4cd21.firebaseapp.com",
    projectId: "khaadi-4cd21",
    storageBucket: "khaadi-4cd21.firebasestorage.app",
    messagingSenderId: "231397957236",
    appId: "1:231397957236:web:02082bb716c2b8d44dbb21"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
