import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    size: string;
    quantity: number;
}

interface CartState {
    cartItems: CartItem[];
}

const getInitialCart = (): CartItem[] => {
    const savedCart = localStorage.getItem('khaadi_cart');
    return savedCart ? JSON.parse(savedCart) : [];
};

const initialState: CartState = {
    cartItems: getInitialCart(),
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const existingItem = state.cartItems.find(
                (item) => item.id === action.payload.id && item.size === action.payload.size
            );

            if (existingItem) {
                existingItem.quantity += action.payload.quantity;
            } else {
                state.cartItems.push(action.payload);
            }
            localStorage.setItem('khaadi_cart', JSON.stringify(state.cartItems));
        },
        removeFromCart: (state, action: PayloadAction<{ id: string; size: string }>) => {
            state.cartItems = state.cartItems.filter(
                (item) => !(item.id === action.payload.id && item.size === action.payload.size)
            );
            localStorage.setItem('khaadi_cart', JSON.stringify(state.cartItems));
        },
        increaseQuantity: (state, action: PayloadAction<{ id: string; size: string }>) => {
            const item = state.cartItems.find(
                (item) => item.id === action.payload.id && item.size === action.payload.size
            );
            if (item) {
                item.quantity += 1;
            }
            localStorage.setItem('khaadi_cart', JSON.stringify(state.cartItems));
        },
        decreaseQuantity: (state, action: PayloadAction<{ id: string; size: string }>) => {
            const item = state.cartItems.find(
                (item) => item.id === action.payload.id && item.size === action.payload.size
            );
            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    state.cartItems = state.cartItems.filter(
                        (i) => !(i.id === action.payload.id && i.size === action.payload.size)
                    );
                }
            }
            localStorage.setItem('khaadi_cart', JSON.stringify(state.cartItems));
        },
        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('khaadi_cart');
        },
        setCart: (state, action: PayloadAction<CartItem[]>) => {
            state.cartItems = action.payload;
            localStorage.setItem('khaadi_cart', JSON.stringify(state.cartItems));
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    setCart,
} = cartSlice.actions;

export default cartSlice.reducer;
