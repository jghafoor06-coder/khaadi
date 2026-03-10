import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { ChevronDown, Search, X } from 'lucide-react';
import { useProducts, useSearchProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductSkeleton';

const Products: React.FC = () => {
    const location = useLocation();
    const pathParts = location.pathname.split('/').filter(Boolean); // e.g. ['women', 'dresses']

    // Initial state derived from URL
    const initialGender = ['men', 'women'].includes(pathParts[0]) ? pathParts[0] : 'All';
    const initialCategory = pathParts.length > 1 ? pathParts[1] : 'All';

    const [activeGender, setActiveGender] = useState<string>(initialGender);
    const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [sortOption, setSortOption] = useState<'Default' | 'Price Low → High' | 'Price High → Low' | 'Newest'>('Default');

    // Sync state with URL if URL changes
    useEffect(() => {
        const parts = location.pathname.split('/').filter(Boolean);
        setActiveGender(['men', 'women'].includes(parts[0]) ? parts[0] : 'All');
        setActiveCategory(parts.length > 1 ? parts[1] : 'All');
    }, [location]);

    const { products: allProducts, isLoading: isAllLoading } = useProducts();
    const { products: searchResults, isLoading: isSearchLoading } = useSearchProducts(searchQuery);

    const isSearching = searchQuery.trim().length >= 2;
    const productsToFilter = isSearching ? searchResults : allProducts;
    const isLoading = isSearching ? isSearchLoading : isAllLoading;

    // Optimized filtering using useMemo
    const filteredAndSortedProducts = useMemo(() => {
        let result = productsToFilter;

        // Filter Gender
        if (activeGender !== 'All') {
            result = result.filter(p => p.gender.toLowerCase() === activeGender.toLowerCase());
        }

        // Filter Category
        if (activeCategory !== 'All') {
            result = result.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
        }

        // Sort
        if (sortOption === 'Price Low → High') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'Price High → Low') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortOption === 'Newest') {
            result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
        }

        return result;
    }, [productsToFilter, activeGender, activeCategory, sortOption]);

    const menCategories = ['All', 'shirts', 'tshirts', 'hoodies', 'jackets', 'pants', 'shorts'];
    const womenCategories = ['All', 'dresses', 'tops', 'jackets', 'pants', 'skirts'];
    const currentCategories = activeGender === 'men' ? menCategories : activeGender === 'women' ? womenCategories : ['All'];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <div className="pt-24 min-h-screen pb-24">
            <div className="max-w-[1600px] mx-auto px-8 md:px-16">

                {/* Page Header */}
                <div className="py-12 border-b border-neutral-100 mb-8 flex flex-col md:flex-row justify-between items-end gap-8">
                    <div>
                        <span className="block text-sm tracking-widest uppercase text-neutral-400 mb-4">
                            {activeGender === 'All' ? 'Collection' : activeGender} {activeCategory !== 'All' && `/ ${activeCategory}`}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-serif capitalize">
                            {activeCategory !== 'All' ? activeCategory : activeGender !== 'All' ? `${activeGender}'s Collection` : 'All Products'}
                        </h1>
                    </div>
                    <p className="max-w-md text-neutral-500 font-sans leading-relaxed text-sm md:text-base">
                        Explore our complete collection of refined essentials and statement pieces, meticulously designed for modern life.
                    </p>
                </div>

                {/* Toolbar: Search, Filters, Sort */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 lg:gap-0 sticky top-16 bg-white/90 backdrop-blur-md z-30 py-4 -mx-8 px-8 md:-mx-16 md:px-16">

                    <div className="flex flex-col sm:flex-row gap-6 lg:gap-12 w-full lg:w-auto overflow-x-auto no-scrollbar">
                        {/* Gender Switch */}
                        <div className="flex gap-6 shrink-0">
                            {['All', 'men', 'women'].map(gender => (
                                <Link
                                    to={gender === 'All' ? '/products' : `/${gender}`}
                                    key={gender}
                                    className={`pb-1 text-sm tracking-wide uppercase font-medium transition-colors border-b-2 ${activeGender === gender ? 'text-black border-black' : 'text-neutral-400 border-transparent hover:text-black hover:border-neutral-300'
                                        }`}
                                >
                                    {gender}
                                </Link>
                            ))}
                        </div>

                        {/* Sub-categories */}
                        {activeGender !== 'All' && (
                            <div className="flex gap-4 shrink-0 px-6 border-l border-neutral-200">
                                {currentCategories.map(cat => (
                                    <Link
                                        to={cat === 'All' ? `/${activeGender}` : `/${activeGender}/${cat}`}
                                        key={cat}
                                        className={`px-4 py-1.5 rounded-full border text-xs tracking-wider uppercase font-medium transition-colors duration-300 ${activeCategory === cat
                                            ? 'bg-black text-white border-black'
                                            : 'bg-transparent text-neutral-500 border-neutral-200 hover:border-black hover:text-black'
                                            }`}
                                    >
                                        {cat}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end shrink-0">
                        {/* Search */}
                        <div className="relative group flex items-center">
                            {isSearchOpen ? (
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 250, opacity: 1 }}
                                    className="flex items-center border-b border-black pb-1"
                                >
                                    <Search size={16} className="text-neutral-400 mr-2" />
                                    <input
                                        type="text"
                                        placeholder="Search collection..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="bg-transparent outline-none text-sm font-sans w-full"
                                        autoFocus
                                    />
                                    <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                                        <X size={16} className="text-neutral-400 hover:text-black ml-2" />
                                    </button>
                                </motion.div>
                            ) : (
                                <button
                                    onClick={() => setIsSearchOpen(true)}
                                    className="flex items-center gap-2 text-sm tracking-wide uppercase font-medium text-neutral-500 hover:text-black transition-colors"
                                >
                                    <Search size={16} />
                                    <span>Search</span>
                                </button>
                            )}
                        </div>

                        {/* Sort options */}
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-sm tracking-wide uppercase font-medium text-neutral-500 hover:text-black transition-colors">
                                <span>{sortOption === 'Default' ? 'Sort By' : sortOption}</span>
                                <ChevronDown size={14} />
                            </button>

                            {/* Dropdown for Sort */}
                            <div className="absolute top-full right-0 mt-4 w-48 bg-white border border-neutral-100 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-4 flex flex-col gap-3">
                                {['Default', 'Price Low → High', 'Price High → Low', 'Newest'].map(option => (
                                    <button
                                        key={option}
                                        onClick={() => setSortOption(option as any)}
                                        className={`text-left text-sm font-sans tracking-wide ${sortOption === option ? 'text-black font-medium' : 'text-neutral-500 hover:text-black'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    key={`${activeGender}-${activeCategory}-${sortOption}-${searchQuery}`} // Force re-animation on filter change
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16"
                >
                    <AnimatePresence mode="popLayout">
                        {isLoading ? (
                            Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
                        ) : filteredAndSortedProducts.length > 0 ? (
                            filteredAndSortedProducts.map((product, index) => (
                                <ProductCard key={product.id} product={product} index={index} />
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full py-24 text-center"
                            >
                                <h3 className="text-2xl font-serif text-neutral-400 mb-4">No pieces found.</h3>
                                <p className="text-neutral-500 font-sans">Try adjusting your filters or search terms.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Products;
