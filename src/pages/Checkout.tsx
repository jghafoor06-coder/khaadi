import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ArrowRight, Lock, Loader2 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { clearCart } from '../redux/slices/cartSlice';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/orderService';
import { serverTimestamp } from 'firebase/firestore';

const Checkout: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { user } = useAuth();
    const cartItems = useAppSelector((state) => state.cart.cartItems);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Customer Form State
    const [customerInfo, setCustomerInfo] = useState({
        name: user?.displayName || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: ''
    });

    // Payment Form State (Simulated)
    const [paymentInfo, setPaymentInfo] = useState({
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    // Redirect if cart is empty
    if (cartItems.length === 0 && !isSubmitting) {
        navigate('/cart');
        return null;
    }

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 || cartItems.length === 0 ? 0 : 25;
    const total = subtotal + shipping;

    const handleCustomerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCustomerInfo(prev => ({ ...prev, [name]: value }));
    };

    const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPaymentInfo(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Basic Validation
        if (!customerInfo.name || !customerInfo.email || !customerInfo.address || !customerInfo.city || !customerInfo.phone) {
            setError('Please fill out all shipping information.');
            window.scrollTo(0, 0);
            return;
        }

        if (!paymentInfo.cardName || !paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv) {
            setError('Please complete the payment details.');
            window.scrollTo(0, 0);
            return;
        }

        if (!user?.uid) {
            setError('You must be logged in to place an order.');
            return;
        }

        setIsSubmitting(true);

        try {
            // Mask card number for display
            const last4 = paymentInfo.cardNumber.slice(-4) || '1234';

            const orderData = {
                userId: user.uid,
                items: cartItems,
                customer: customerInfo,
                payment: {
                    method: 'Credit Card',
                    cardLast4: last4
                },
                total: total,
                status: 'Processing',
                createdAt: serverTimestamp()
            };

            const orderId = await orderService.createOrder(orderData);

            // Clear the Redux Cart (this will sync to firestore as well because of useCartSync)
            dispatch(clearCart());

            // Navigate to success page
            navigate('/order-success', {
                state: {
                    orderId,
                    total
                }
            });

        } catch (err: any) {
            console.error(err);
            setError('Failed to place order. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-32 min-h-screen pb-24 bg-white">
            <div className="max-w-7xl mx-auto px-8 md:px-16">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif">Checkout</h1>
                    <p className="text-neutral-500 font-sans tracking-wide mt-2">Complete your order securely.</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 text-red-600 p-4 mb-8 text-sm flex items-center justify-between"
                    >
                        <span>{error}</span>
                    </motion.div>
                )}

                <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-16">
                    {/* Form Section */}
                    <div className="w-full lg:w-2/3 space-y-12">

                        {/* Shipping Details */}
                        <div>
                            <h2 className="text-xl font-serif mb-6 flex items-center gap-3 border-b border-neutral-100 pb-4">
                                <Truck size={20} className="text-neutral-400" /> Shipping Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={customerInfo.name}
                                        onChange={handleCustomerChange}
                                        required
                                        className="w-full bg-neutral-50 py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={customerInfo.email}
                                        onChange={handleCustomerChange}
                                        required
                                        className="w-full bg-neutral-50 py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={customerInfo.address}
                                        onChange={handleCustomerChange}
                                        required
                                        className="w-full bg-neutral-50 py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="123 Street Name, Apt 4"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={customerInfo.city}
                                        onChange={handleCustomerChange}
                                        required
                                        className="w-full bg-neutral-50 py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={customerInfo.phone}
                                        onChange={handleCustomerChange}
                                        required
                                        className="w-full bg-neutral-50 py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment Details (Simulated) */}
                        <div>
                            <h2 className="text-xl font-serif mb-6 flex items-center gap-3 border-b border-neutral-100 pb-4">
                                <CreditCard size={20} className="text-neutral-400" /> Payment Details
                            </h2>
                            <p className="text-xs text-neutral-500 mb-6 font-sans">For simulation purposes only. Do not enter real credit card information.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-neutral-50 p-6 border border-neutral-100">
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Cardholder Name</label>
                                    <input
                                        type="text"
                                        name="cardName"
                                        value={paymentInfo.cardName}
                                        onChange={handlePaymentChange}
                                        required
                                        className="w-full bg-white py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="Name on card"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Card Number</label>
                                    <input
                                        type="text"
                                        name="cardNumber"
                                        value={paymentInfo.cardNumber}
                                        onChange={handlePaymentChange}
                                        required
                                        maxLength={16}
                                        className="w-full bg-white py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans tracking-widest"
                                        placeholder="0000 0000 0000 0000"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">Expiry Date</label>
                                    <input
                                        type="text"
                                        name="expiry"
                                        value={paymentInfo.expiry}
                                        onChange={handlePaymentChange}
                                        required
                                        className="w-full bg-white py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="MM/YY"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-medium text-neutral-400">CVV</label>
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={paymentInfo.cvv}
                                        onChange={handlePaymentChange}
                                        required
                                        maxLength={4}
                                        className="w-full bg-white py-3 px-4 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-sans"
                                        placeholder="123"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-neutral-50 p-8 sticky top-32">
                            <h2 className="text-xl font-serif mb-8 flex items-center justify-between border-b border-neutral-200 pb-4">
                                <span>Order Summary</span>
                            </h2>

                            {/* Cart Items List */}
                            <div className="space-y-4 mb-8">
                                {cartItems.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                        <div className="w-16 h-20 bg-white flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-serif text-sm truncate pr-4">{item.name}</h3>
                                                <span className="font-sans text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                            <p className="text-xs text-neutral-500 font-sans mt-1">Size: {item.size} | Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 mb-8 font-sans text-sm border-y border-neutral-200 py-6">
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

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-black text-white py-5 flex items-center justify-center gap-3 font-medium tracking-widest uppercase text-sm hover:bg-neutral-900 transition-all disabled:bg-neutral-300 disabled:cursor-not-allowed group mb-6"
                            >
                                {isSubmitting ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    <>
                                        <span>Place Order</span>
                                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 uppercase tracking-widest font-medium">
                                <Lock size={12} /> Secure Connection
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
