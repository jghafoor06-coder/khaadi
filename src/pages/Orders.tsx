import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, Calendar, CreditCard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/orderService';

const Orders: React.FC = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (user?.uid) {
                try {
                    const fetchedOrders = await orderService.getUserOrders(user.uid);
                    setOrders(fetchedOrders);
                } catch (error) {
                    console.error("Failed to fetch orders:", error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchOrders();
    }, [user]);

    const formatDate = (timestamp: any) => {
        if (!timestamp) return 'Processing';
        if (timestamp.toDate) {
            return timestamp.toDate().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }
        return new Date(timestamp).toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-neutral-50">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-24 bg-neutral-50 px-8">
            <div className="max-w-5xl mx-auto">

                <Link to="/account" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-neutral-400 hover:text-black transition-colors mb-8">
                    <ArrowLeft size={16} /> Back to Account
                </Link>

                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-4xl font-serif mb-2">Order History</h1>
                        <p className="text-neutral-500 font-sans tracking-wide">Review your past purchases and track current orders.</p>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-16 text-center border border-neutral-100 shadow-sm"
                    >
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center">
                                <Package size={32} className="text-neutral-300" />
                            </div>
                        </div>
                        <h2 className="text-xl font-serif mb-4">No Orders Yet</h2>
                        <p className="text-neutral-500 mb-8 font-sans">You haven't placed any orders with us yet.</p>
                        <Link
                            to="/products"
                            className="inline-block bg-black text-white px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-neutral-900 transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </motion.div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order, index) => (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white border border-neutral-200 shadow-sm overflow-hidden"
                            >
                                {/* Order Header */}
                                <div className="bg-neutral-50 border-b border-neutral-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full md:w-auto">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-1">Order Placed</p>
                                            <p className="font-sans text-sm flex items-center gap-2">
                                                <Calendar size={14} className="text-neutral-400" />
                                                {formatDate(order.createdAt)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-1">Total</p>
                                            <p className="font-sans font-medium text-sm">
                                                ${order.total.toFixed(2)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-1">Status</p>
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                {order.status}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-1">Order #</p>
                                            <p className="font-mono text-xs">{order.id}</p>
                                        </div>
                                    </div>

                                </div>

                                {/* Order Items */}
                                <div className="p-6">
                                    <div className="space-y-6">
                                        {order.items.map((item: any, i: number) => (
                                            <div key={`${item.id}-${item.size}-${i}`} className="flex gap-6">
                                                <div className="w-20 md:w-24 aspect-[3/4] bg-neutral-100 flex-shrink-0">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 flex flex-col pt-2">
                                                    <h3 className="font-serif text-lg mb-1">{item.name}</h3>
                                                    <div className="text-sm font-sans text-neutral-500 space-y-1">
                                                        <p>Size: {item.size}</p>
                                                        <p>Qty: {item.quantity}</p>
                                                        <p className="text-black font-medium mt-2">${item.price.toFixed(2)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Order Footer */}
                                <div className="bg-neutral-50 border-t border-neutral-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div className="flex items-center gap-3 text-sm text-neutral-600 font-sans">
                                        <CreditCard size={18} className="text-neutral-400" />
                                        <span>Paid with {order.payment?.method} ending in <span className="font-mono">{order.payment?.cardLast4}</span></span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
