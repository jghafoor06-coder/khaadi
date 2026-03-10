import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const Account: React.FC = () => {
    const { user, getUserProfile, logout } = useAuth();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            if (user?.uid) {
                try {
                    const data = await getUserProfile(user.uid);
                    setProfile(data);
                } catch (error) {
                    console.error("Error fetching profile:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user, getUserProfile]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-white px-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
            </div>
        );
    }

    if (!user) {
        return null; // Will be caught by ProtectedRoute anyway
    }

    const formatDate = (timestamp: any) => {
        if (!timestamp) return 'Just now';
        // Handle Firestore timestamp
        if (timestamp.toDate) {
            return timestamp.toDate().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
        return new Date(timestamp).toLocaleDateString();
    };

    return (
        <div className="min-h-screen pt-32 pb-24 bg-neutral-50 px-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl font-serif mb-4">My Account</h1>
                    <p className="text-neutral-500 font-sans tracking-wide">Manage your personal information and orders.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar */}
                    <div className="md:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white p-6 shadow-sm border border-neutral-100"
                        >
                            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-neutral-100">
                                <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center text-xl font-serif">
                                    {profile?.name ? profile.name.charAt(0).toUpperCase() : user.email?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-medium font-sans">{profile?.name || 'User'}</h3>
                                    <p className="text-xs text-neutral-500 truncate w-32">{user.email}</p>
                                </div>
                            </div>

                            <nav className="space-y-2">
                                <button className="w-full text-left px-4 py-3 bg-neutral-50 text-black font-medium text-sm tracking-wide flex items-center gap-3">
                                    <User size={16} /> Profile Details
                                </button>
                                <Link to="/orders" className="w-full text-left px-4 py-3 text-neutral-500 hover:bg-neutral-50 hover:text-black font-medium text-sm tracking-wide transition-colors flex items-center gap-3">
                                    Orders
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 font-medium text-sm tracking-wide transition-colors flex items-center gap-3 mt-4"
                                >
                                    <LogOut size={16} /> Sign Out
                                </button>
                            </nav>
                        </motion.div>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 shadow-sm border border-neutral-100"
                        >
                            <h2 className="text-xl font-serif mb-8 pb-4 border-b border-neutral-100">Profile Details</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-medium text-neutral-400 mb-2">Full Name</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-neutral-50 border border-neutral-100">
                                        <User size={18} className="text-neutral-400" />
                                        <span className="font-sans text-neutral-800">{profile?.name || user.displayName || 'Not provided'}</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-medium text-neutral-400 mb-2">Email Address</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-neutral-50 border border-neutral-100">
                                        <Mail size={18} className="text-neutral-400" />
                                        <span className="font-sans text-neutral-800">{user.email}</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-widest font-medium text-neutral-400 mb-2">Account Created</label>
                                    <div className="flex items-center gap-3 px-4 py-3 bg-neutral-50 border border-neutral-100">
                                        <Calendar size={18} className="text-neutral-400" />
                                        <span className="font-sans text-neutral-800">
                                            {profile?.createdAt ? formatDate(profile.createdAt) : 'Recently'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;
