import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    updateProfile,
    type User
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase/firebaseConfig';

export const authService = {
    // Signup
    async signup(email: string, password: string, name: string) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update profile with name
        await updateProfile(user, { displayName: name });

        // Create user document in Firestore
        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            email: user.email,
            name: name,
            createdAt: serverTimestamp(),
        });

        return user;
    },

    // Login
    async login(email: string, password: string) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    },

    // Google Sign In
    async signInWithGoogle() {
        const userCredential = await signInWithPopup(auth, googleProvider);
        const user = userCredential.user;

        // Check if user exists in Firestore, if not create them
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            await setDoc(docRef, {
                uid: user.uid,
                email: user.email,
                name: user.displayName || 'Google User',
                createdAt: serverTimestamp(),
            });
        }

        return user;
    },

    // Logout
    async logout() {
        await signOut(auth);
    },

    // Get current user session
    onAuthChange(callback: (user: User | null) => void) {
        return onAuthStateChanged(auth, callback);
    },

    // Get user profile data from Firestore
    async getUserProfile(uid: string) {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        }
        return null;
    }
};
