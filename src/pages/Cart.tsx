import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ArrowRight, Lock, ShoppingBag } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/slices/cartSlice';

const Cart: React.FC = () => {
    const cartItems = useAppSelector((state) => state.cart.cartItems);
    const dispatch = useAppDispatch();

    const handleIncrease = (id: string, size: string) => {
        dispatch(increaseQuantity({ id, size }));
    };

    const handleDecrease = (id: string, size: string) => {
        dispatch(decreaseQuantity({ id, size }));
    };

    const handleRemove = (id: string, size: string) => {
        dispatch(removeFromCart({ id, size }));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 || cartItems.length === 0 ? 0 : 25;
    const total = subtotal + shipping;

    return (
        <div className="pt-32 min-h-screen pb-24 bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16">
                <div className="flex items-center gap-4 mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif">Shopping Bag</h1>
                    <span className="text-neutral-400 font-sans text-xl">({cartItems.length})</span>
                </div>

                {cartItems.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24 flex flex-col items-center"
                    >
                        <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mb-8">
                            <ShoppingBag size={32} className="text-neutral-300" />
                        </div>
                        <p className="text-xl font-serif text-neutral-500 mb-8">Your bag is empty.</p>
                        <Link
                            to="/products"
                            className="inline-block border border-black px-10 py-4 font-medium tracking-widest uppercase text-sm hover:bg-black hover:text-white transition-colors duration-300"
                        >
                            Discover Collection
                        </Link>
                    </motion.div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-16">

                        {/* Bag Items */}
                        <div className="w-full lg:w-2/3">
                            <div className="hidden md:grid grid-cols-12 gap-4 border-b border-neutral-100 pb-4 mb-4 text-xs font-medium tracking-widest uppercase text-neutral-400">
                                <div className="col-span-6">Product</div>
                                <div className="col-span-3 text-center">Quantity</div>
                                <div className="col-span-3 text-right">Total</div>
                            </div>

                            <div className="flex flex-col">
                                <AnimatePresence mode="popLayout">
                                    {cartItems.map((item) => (
                                        <motion.div
                                            key={`${item.id}-${item.size}`}
                                            layout
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                                            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-neutral-100 py-8"
                                        >
                                            {/* Product Image & Info */}
                                            <div className="md:col-span-6 flex gap-6">
                                                <Link to={`/product/${item.id}`} className="w-24 md:w-32 aspect-[3/4] flex-shrink-0 bg-neutral-50 overflow-hidden">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </Link>
                                                <div className="flex flex-col justify-center">
                                                    <Link to={`/product/${item.id}`} className="font-serif text-lg md:text-xl mb-1 hover:text-neutral-500 transition-colors">
                                                        {item.name}
                                                    </Link>
                                                    <p className="text-sm font-sans mb-4 text-neutral-500">Size: {item.size}</p>
                                                    <button
                                                        onClick={() => handleRemove(item.id, item.size)}
                                                        className="flex items-center gap-2 text-xs text-neutral-400 hover:text-black transition-colors uppercase tracking-widest w-fit"
                                                    >
                                                        <X size={14} /> Remove
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Quantity Selector */}
                                            <div className="md:col-span-3 flex justify-start md:justify-center">
                                                <div className="flex items-center border border-neutral-200 w-fit h-12">
                                                    <button
                                                        onClick={() => handleDecrease(item.id, item.size)}
                                                        className="w-10 h-full flex items-center justify-center text-neutral-400 hover:text-black transition-colors"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-10 text-center font-sans text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => handleIncrease(item.id, item.size)}
                                                        className="w-10 h-full flex items-center justify-center text-neutral-400 hover:text-black transition-colors"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Total Price */}
                                            <div className="md:col-span-3 text-left md:text-right font-sans text-lg">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="w-full lg:w-1/3">
                            <div className="bg-neutral-50 p-8 sticky top-32">
                                <h2 className="text-xl font-serif mb-8 flex items-center justify-between">
                                    <span>Order Summary</span>
                                </h2>

                                <div className="space-y-4 mb-8 font-sans text-sm border-b border-neutral-200 pb-8">
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Shipping</span>
                                        <span>{shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between font-sans text-xl mb-10">
                                    <span>Total</span>
                                    <span className="font-medium">${total.toFixed(2)}</span>
                                </div>

                                <Link
                                    to="/checkout"
                                    className="w-full bg-black text-white py-5 flex items-center justify-center gap-3 font-medium tracking-widest uppercase text-sm hover:bg-neutral-900 transition-colors mb-6 group"
                                >
                                    <span>Checkout</span>
                                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                </Link>

                                <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 uppercase tracking-widest font-medium">
                                    <Lock size={12} /> Secure Checkout
                                </div>

                                <div className="mt-8 pt-8 border-t border-neutral-100 text-[10px] text-neutral-400 uppercase tracking-widest leading-relaxed">
                                    Complimentary standard shipping on orders over $500. Returns are accepted within 30 days.
                                </div>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
