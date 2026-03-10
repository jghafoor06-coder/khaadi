import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import type { CartItem } from '../redux/slices/cartSlice';

export interface OrderData {
    userId: string;
    items: CartItem[];
    customer: {
        name: string;
        email: string;
        phone: string;
        address: string;
        city: string;
    };
    payment: {
        method: string;
        cardLast4: string;
    };
    total: number;
    status: string;
    createdAt: Date | any; // To allow Firestore serverTimestamp
}

export const orderService = {
    // Create a new order in Firestore
    async createOrder(orderData: OrderData) {
        try {
            const ordersRef = collection(db, 'orders');
            const docRef = await addDoc(ordersRef, orderData);
            return docRef.id;
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    },

    // Fetch orders for a specific user
    async getUserOrders(userId: string) {
        try {
            const ordersRef = collection(db, 'orders');
            const q = query(
                ordersRef,
                where('userId', '==', userId),
                orderBy('createdAt', 'desc')
            );

            const querySnapshot = await getDocs(q);
            const orders: any[] = [];

            querySnapshot.forEach((doc) => {
                orders.push({
                    id: doc.id,
                    ...doc.data()
                });
            });

            return orders;
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    }
};
