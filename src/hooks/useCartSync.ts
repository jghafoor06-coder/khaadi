import { useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { useAuth } from './useAuth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { setCart } from '../redux/slices/cartSlice';


export const useCartSync = () => {
    const { user, isAuthenticated } = useAuth();
    const cartItems = useAppSelector((state) => state.cart.cartItems);
    const dispatch = useAppDispatch();

    // Ref to track if we've loaded the cart initially
    const hasLoadedInitialCart = useRef(false);

    // Effect to fetch the cart when the user logs in
    useEffect(() => {
        const fetchInitialCart = async () => {
            if (isAuthenticated && user?.uid && !hasLoadedInitialCart.current) {
                try {
                    const docRef = doc(db, 'users', user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists() && docSnap.data().cart) {
                        dispatch(setCart(docSnap.data().cart));
                    }
                } catch (error) {
                    console.error("Error fetching cart from Firestore:", error);
                } finally {
                    hasLoadedInitialCart.current = true;
                }
            } else if (!isAuthenticated) {
                // If the user logs out, reset the ref for the next login
                hasLoadedInitialCart.current = false;
            }
        };

        fetchInitialCart();
    }, [user, isAuthenticated, dispatch]);

    // Effect to sync the cart to Firestore whenever it changes
    useEffect(() => {
        const syncCartToFirestore = async () => {
            // Only sync if we've authenticated, we have loaded the initial cart, and there is a change.
            if (isAuthenticated && user?.uid && hasLoadedInitialCart.current) {
                try {
                    const docRef = doc(db, 'users', user.uid);
                    await setDoc(docRef, { cart: cartItems }, { merge: true });
                } catch (error) {
                    console.error("Error syncing cart to Firestore:", error);
                }
            }
        };

        syncCartToFirestore();
    }, [cartItems, isAuthenticated, user]);
};
