import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, ArrowLeft, Ruler, RefreshCw, Truck } from 'lucide-react';
import { useProduct, useCategoryProducts } from '../hooks/useProducts';
import { ProductDetailSkeleton, ProductCardSkeleton } from '../components/ProductSkeleton';
import ProductCard from '../components/ProductCard';
import { useAppDispatch } from '../redux/hooks';
import { addToCart } from '../redux/slices/cartSlice';
import { Check } from 'lucide-react';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { product, isLoading: isProductLoading, error } = useProduct(id);

    // Always fetch related products for the current product's category
    const { products: categoryProducts, isLoading: isRelatedLoading } = useCategoryProducts(product?.category || '');

    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');
    const [isAdded, setIsAdded] = useState(false);
    const [sizeError, setSizeError] = useState(false);
    const dispatch = useAppDispatch();

    const handleAddToCart = () => {
        if (!selectedSize) {
            setSizeError(true);
            setTimeout(() => setSizeError(false), 2000);
            return;
        }

        if (product) {
            const cartItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                size: selectedSize,
                quantity: 1
            };

            dispatch(addToCart(cartItem));
            setIsAdded(true);
            setTimeout(() => setIsAdded(false), 2000);
        }
    };

    if (isProductLoading) {
        return (
            <div className="pt-24 min-h-screen pb-24 max-w-[1600px] mx-auto px-8 md:px-16">
                <ProductDetailSkeleton />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="pt-32 min-h-screen text-center">
                <h2 className="text-2xl font-serif text-neutral-400 mb-4">Product Not Found</h2>
                <Link to="/products" className="text-black border-b border-black pb-1 uppercase tracking-widest text-sm font-medium">Continue Shopping</Link>
            </div>
        );
    }

    const relatedProducts = categoryProducts.filter(p => p.id !== product.id).slice(0, 4);

    return (
        <div className="pt-24 min-h-screen pb-24">
            <div className="max-w-[1600px] mx-auto px-8 md:px-16">

                {/* Breadcrumb */}
                <div className="py-6 mb-4">
                    <Link to="/products" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-black transition-colors font-medium tracking-wide uppercase">
                        <ArrowLeft size={16} />
                        <span>Back to Collection</span>
                    </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">

                    {/* Left Area - Gallery */}
                    <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {product.images.map((img, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className={`relative bg-neutral-50 overflow-hidden ${idx === 0 ? 'md:col-span-2 aspect-[3/4] md:aspect-auto md:h-[800px]' : 'aspect-square'}`}
                            >
                                <img
                                    src={img}
                                    alt={`${product.name} view ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                    loading={idx === 0 ? 'eager' : 'lazy'}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Right Area - Details */}
                    <div className="w-full lg:w-2/5 flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="sticky top-32"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-neutral-400 tracking-widest uppercase text-xs font-medium block capitalize">{product.gender} / {product.category}</span>
                                {product.isNew && (
                                    <span className="bg-black text-white px-3 py-1 text-[10px] uppercase tracking-widest font-medium">New Arrival</span>
                                )}
                            </div>

                            <h1 className="text-3xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
                            <p className="text-2xl font-sans mb-10">${product.price.toFixed(2)}</p>

                            {/* Sizes */}
                            <div className="mb-10">
                                <div className="flex justify-between items-end mb-4">
                                    <span className="text-sm font-medium uppercase tracking-widest">Select Size</span>
                                    <button className="flex items-center gap-2 text-xs text-neutral-500 hover:text-black transition-colors tracking-wide uppercase">
                                        <Ruler size={14} /> Size Guide
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes?.map(size => (
                                        <button
                                            key={size}
                                            onClick={() => {
                                                setSelectedSize(size);
                                                setSizeError(false);
                                            }}
                                            className={`w-14 h-14 border flex items-center justify-center font-sans text-sm transition-all duration-300 ${selectedSize === size
                                                ? 'border-black bg-black text-white'
                                                : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                                                } ${sizeError && !selectedSize ? 'border-red-500 animate-shake' : ''}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                                {sizeError && (
                                    <p className="text-red-500 text-xs mt-3 uppercase tracking-widest font-medium">Please select a size</p>
                                )}
                            </div>

                            {/* Add to Cart */}
                            <div className="flex gap-4 mb-12">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleAddToCart}
                                    className={`flex-1 ${isAdded ? 'bg-green-600' : 'bg-black'} text-white py-5 flex items-center justify-center gap-3 font-medium uppercase tracking-widest cursor-pointer text-sm transition-colors`}
                                >
                                    {isAdded ? (
                                        <>
                                            <Check size={18} />
                                            <span>Added to Cart</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBag size={18} />
                                            <span>Add to Cart</span>
                                        </>
                                    )}
                                </motion.button>
                                <button className="w-16 h-[60px] border border-neutral-200 flex items-center justify-center text-neutral-400 hover:text-black hover:border-black transition-colors">
                                    <Heart size={20} />
                                </button>
                            </div>

                            {/* Description Tabs */}
                            <div className="border-t border-neutral-200 pt-8">
                                <div className="flex gap-8 mb-6 border-b border-neutral-100 pb-4">
                                    <button
                                        onClick={() => setActiveTab('details')}
                                        className={`font-medium tracking-widest uppercase text-xs pb-4 -mb-4 border-b-2 transition-colors ${activeTab === 'details' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'}`}
                                    >
                                        Details
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('shipping')}
                                        className={`font-medium tracking-widest uppercase text-xs pb-4 -mb-4 border-b-2 transition-colors ${activeTab === 'shipping' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'}`}
                                    >
                                        Shipping & Returns
                                    </button>
                                </div>

                                <div className="min-h-[150px]">
                                    <AnimatePresence mode="wait">
                                        {activeTab === 'details' ? (
                                            <motion.div
                                                key="details"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className="text-neutral-500 leading-relaxed font-sans"
                                            >
                                                <p className="mb-4">{product.description}</p>
                                                <ul className="list-disc pl-5 space-y-2 mt-4 text-sm">
                                                    <li>From the {product.collection} collection</li>
                                                    <li>Custom woven fabric exclusively made in Italy</li>
                                                    <li>Hand-stitched finishing</li>
                                                    <li>Dry clean only</li>
                                                </ul>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="shipping"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className="text-neutral-500 text-sm leading-relaxed"
                                            >
                                                <ul className="space-y-4">
                                                    <li className="flex items-start gap-4">
                                                        <Truck className="mt-1 flex-shrink-0" size={18} />
                                                        <div>
                                                            <strong className="block text-black font-medium mb-1">Standard Delivery (3-5 days)</strong>
                                                            Complimentary on orders over $500.
                                                        </div>
                                                    </li>
                                                    <li className="flex items-start gap-4">
                                                        <RefreshCw className="mt-1 flex-shrink-0" size={18} />
                                                        <div>
                                                            <strong className="block text-black font-medium mb-1">Free Returns</strong>
                                                            Within 30 days of receipt. Items must be unworn.
                                                        </div>
                                                    </li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                        </motion.div>
                    </div>
                </div>

                {/* Related Products Section */}
                <div className="border-t border-neutral-100 pt-24">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="text-3xl font-serif">Complete the Look</h2>
                        <Link to={`/${product.gender}`} className="text-sm uppercase tracking-widest font-medium border-b border-black pb-1 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                            More {product.gender}'s {product.category}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                        <AnimatePresence mode="popLayout">
                            {isRelatedLoading
                                ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
                                : relatedProducts.map((p, idx) => (
                                    <ProductCard key={p.id} product={p} index={idx} />
                                ))
                            }
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetail;
