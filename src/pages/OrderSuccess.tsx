import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const OrderSuccess: React.FC = () => {
    const location = useLocation();
    const state = location.state as { orderId: string; total: number } | null;

    // If a user navigates here manually without placing an order, redirect home
    if (!state?.orderId) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-neutral-50 px-8">
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-md w-full bg-white p-12 text-center border border-neutral-100 shadow-sm"
            >
                <div className="flex justify-center mb-8">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle size={40} className="text-green-500" />
                    </div>
                </div>

                <h1 className="text-3xl font-serif mb-4">Order Placed Successfully</h1>
                <p className="text-neutral-500 font-sans tracking-wide mb-8">
                    Thank you for your purchase. Your order has been received and is now being processed.
                </p>

                <div className="bg-neutral-50 p-6 mb-8 text-left border border-neutral-100">
                    <div className="flex justify-between items-center mb-4 border-b border-neutral-200 pb-4">
                        <span className="text-xs uppercase tracking-widest font-medium text-neutral-400">Order Ref</span>
                        <span className="font-mono text-sm">{state.orderId}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                        <span className="font-sans">Total Amount</span>
                        <span className="font-medium font-sans">${state.total.toFixed(2)}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <Link
                        to="/orders"
                        className="w-full bg-black text-white py-4 flex items-center justify-center gap-3 font-medium uppercase tracking-widest text-sm hover:bg-neutral-900 transition-colors"
                    >
                        View My Orders <ArrowRight size={16} />
                    </Link>
                    <Link
                        to="/products"
                        className="w-full bg-white border border-black text-black py-4 flex items-center justify-center font-medium uppercase tracking-widest text-sm hover:bg-neutral-50 transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
