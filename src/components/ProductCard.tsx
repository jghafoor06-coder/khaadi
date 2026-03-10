import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye, Check } from 'lucide-react';
import type { Product } from '../types/product';
import { useAppDispatch } from '../redux/hooks';
import { addToCart } from '../redux/slices/cartSlice';

interface ProductCardProps {
    product: Product;
    index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const dispatch = useAppDispatch();
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: product.sizes[0] || 'M',
            quantity: 1
        };

        dispatch(addToCart(cartItem));
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="group"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-6">
                <Link to={`/product/${product.id}`}>
                    {product.images && product.images.length > 0 ? (
                        <>
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0 absolute inset-0 z-10"
                                loading="lazy"
                            />
                            {product.images[1] && (
                                <img
                                    src={product.images[1]}
                                    alt={`${product.name} alternate`}
                                    className="w-full h-full object-cover absolute inset-0 z-0"
                                    loading="lazy"
                                />
                            )}
                        </>
                    ) : (
                        <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-neutral-400">No Image</div>
                    )}
                </Link>

                {product.isNew && (
                    <div className="absolute top-4 left-4 z-20 bg-white px-3 py-1 text-[10px] uppercase tracking-widest font-medium">
                        New
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 flex gap-2 translate-y-[120%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
                    <button
                        onClick={handleAddToCart}
                        className={`flex-1 ${isAdded ? 'bg-green-600' : 'bg-white'} ${isAdded ? 'text-white' : 'text-black'} py-4 flex items-center justify-center gap-2 font-medium tracking-wide uppercase text-xs transition-all duration-300 hover:bg-black hover: cursor-pointer hover:text-white active:scale-95`}
                    >
                        {isAdded ? (
                            <>
                                <Check size={16} />
                                <span>Added</span>
                            </>
                        ) : (
                            <>
                                <ShoppingBag size={16} />
                                <span>Add</span>
                            </>
                        )}
                    </button>
                    <Link to={`/product/${product.id}`} className="w-12 bg-white text-black flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-400">
                        <Eye size={18} />
                    </Link>
                </div>

                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none z-10"></div>
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-serif text-lg mb-1 group-hover:text-neutral-600 transition-colors">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p className="text-neutral-400 text-sm font-sans capitalize">{product.category}</p>
                </div>
                <p className="font-sans font-medium">${product.price.toFixed(2)}</p>
            </div>
        </motion.div>
    );
};

export default React.memo(ProductCard);
