import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '../redux/hooks';
import { useAuth } from '../hooks/useAuth';

const categories = ['Shirts', 'T-Shirts', 'Hoodies', 'Jackets', 'Pants', 'Shorts'];

const MegaMenu = ({ category, onMouseLeave }: { category: string; onMouseLeave: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            onMouseLeave={onMouseLeave}
            className="absolute top-full left-0 w-full bg-white border-b border-neutral-100 shadow-sm z-50 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex">
                <div className="w-1/3 pr-12">
                    <h3 className="text-xl font-serif mb-6">{category} Collection</h3>
                    <ul className="space-y-4">
                        {categories.map((cat) => (
                            <li key={cat}>
                                <Link to="/products" className="text-neutral-500 hover:text-black transition-colors block font-sans">
                                    {cat}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="w-2/3 flex space-x-6">
                    <div className="w-1/2 relative aspect-[3/4] overflow-hidden group">
                        <img
                            src={category === 'Men' ? "https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" : "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                            alt="New Arrivals"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <span className="text-white text-sm font-medium tracking-wide uppercase">New Season</span>
                        </div>
                    </div>
                    <div className="w-1/2 relative aspect-[3/4] overflow-hidden group hidden md:block">
                        <img
                            src={category === 'Men' ? "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" : "https://images.unsplash.com/photo-1583391733958-d15070019fa5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                            alt="Essentials"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                        <div className="absolute bottom-6 left-6">
                            <span className="text-white text-sm font-medium tracking-wide uppercase">Essentials</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    // Auth State
    const { isAuthenticated, logout, user } = useAuth();

    // Determine display name
    const displayName = user?.displayName || user?.email?.split('@')[0] || 'Account';

    // Redux State
    const cartItems = useAppSelector((state) => state.cart.cartItems);
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on mount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Determine text color based on path and scroll
    const navClass = isScrolled || !isHomePage ? "bg-white text-black shadow-sm" : "bg-transparent text-white";
    const iconClass = isScrolled || !isHomePage ? "text-black" : "text-white";

    // Custom height transitions
    const navHeightClass = isScrolled ? "h-16" : "h-24";

    return (
        <motion.nav
            initial={false}
            className={`fixed top-0 w-full z-50 transition-all duration-500 ${navClass}`}
            onMouseLeave={() => setActiveMenu(null)}
        >
            <div className={`max-w-7xl mx-auto px-8 md:px-16 flex items-center justify-between transition-all duration-500 ${navHeightClass}`}>

                {/* Logo */}
                <div className="flex-1">
                    <Link to="/" className="text-2xl font-serif tracking-tight font-medium">
                        KHAADI
                    </Link>
                </div>

                {/* Center Links */}
                <div className="hidden md:flex flex-1 justify-center space-x-12 font-sans text-sm tracking-wide uppercase font-medium">
                    <div
                        className="h-full flex items-center cursor-pointer py-4 relative group"
                        onMouseEnter={() => setActiveMenu('Men')}
                    >
                        <span>Men</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                    </div>
                    <div
                        className="h-full flex items-center cursor-pointer py-4 relative group"
                        onMouseEnter={() => setActiveMenu('Women')}
                    >
                        <span>Women</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                    </div>
                    <Link to="/products" className="h-full flex items-center py-4 relative group whitespace-nowrap" onMouseEnter={() => setActiveMenu(null)}>
                        <span>New Arrivals</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link to="/products" className="h-full flex items-center py-4 relative group whitespace-nowrap" onMouseEnter={() => setActiveMenu(null)}>
                        <span>Collections</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </div>

                {/* Icons */}
                <div className="flex-1 flex justify-end items-center space-x-6">
                    <button className={`hover:opacity-70 transition-opacity ${iconClass}`}>
                        <Search size={20} strokeWidth={1.5} />
                    </button>

                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <Link to="/account" className={`text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity flex items-center gap-1 ${iconClass}`}>
                                    <User size={14} className="mb-[2px]" /> Hi, {displayName.slice(0, 10)}{displayName.length > 10 ? '...' : ''}
                                </Link>
                                <button
                                    onClick={() => logout()}
                                    className={`text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity ${iconClass}`}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className={`text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity ${iconClass}`}>
                                    Login
                                </Link>
                                <Link to="/signup" className={`text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity ${iconClass}`}>
                                    Signup
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden">
                        <Link to={isAuthenticated ? "/account" : "/login"} className={`hover:opacity-70 transition-opacity ${iconClass}`}>
                            <User size={20} strokeWidth={1.5} />
                        </Link>
                    </div>

                    <Link to="/cart" className={`hover:opacity-70 transition-opacity relative ${iconClass}`}>
                        <ShoppingBag size={20} strokeWidth={1.5} />
                        <AnimatePresence>
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>
            </div>

            {/* Mega Menu Dropdown */}
            <AnimatePresence>
                {activeMenu && (
                    <MegaMenu
                        category={activeMenu}
                        onMouseLeave={() => setActiveMenu(null)}
                    />
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
