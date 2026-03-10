import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductSkeleton';
import { useProducts } from '../hooks/useProducts';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const heroSlides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        title: 'New Season Collection',
        subtitle: 'Redefining minimal elegance for the modern wardrobe.'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        title: 'The Essentials',
        subtitle: 'Foundation pieces crafted from exceptional materials.'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1550614000-4b95dd26cc08?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
        title: 'Enduring Craft',
        subtitle: 'Invest in longevity with our timeless tailoring.'
    }
];

const Home: React.FC = () => {
    const { products, isLoading } = useProducts();

    // Memoize featured products
    const featuredProducts = React.useMemo(() => {
        return products.filter(p => p.isNew).slice(0, 8);
    }, [products]);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[600px] w-full bg-black">
                <Swiper
                    modules={[Autoplay, EffectFade, Navigation, Pagination]}
                    effect="fade"
                    speed={1500}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    loop={true}
                    className="w-full h-full"
                >
                    {heroSlides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            {({ isActive }) => (
                                <div className="relative w-full h-full overflow-hidden">
                                    <div className={`absolute inset-0 transition-transform duration-[10000ms] ease-linear ${isActive ? 'scale-110' : 'scale-100'}`}>
                                        <img src={slide.image} alt={slide.title} className="w-full h-full object-cover opacity-80" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/40"></div>
                                    </div>

                                    <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                                        <div className="max-w-3xl">
                                            <motion.h1
                                                initial={{ opacity: 0, y: 30 }}
                                                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                                                className="text-5xl md:text-7xl lg:text-8xl text-white font-serif tracking-tight mb-6"
                                            >
                                                {slide.title}
                                            </motion.h1>

                                            <motion.p
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                                transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                                className="text-lg md:text-xl text-white/90 font-sans tracking-wide mb-10 mx-auto max-w-xl"
                                            >
                                                {slide.subtitle}
                                            </motion.p>

                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                                transition={{ duration: 1, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                                            >
                                                <Link
                                                    to="/products"
                                                    className="group inline-flex items-center gap-4 bg-white text-black px-10 py-5 font-medium tracking-widest uppercase text-sm hover:bg-black hover:text-white transition-all duration-500"
                                                >
                                                    <span>Shop Now</span>
                                                    <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                                                </Link>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* Featured Products Section */}
            <section className="py-24 md:py-32 px-8 md:px-16 max-w-[1600px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">Curated Arrivals</h2>
                        <p className="text-lg text-neutral-500 font-sans">
                            Discover our latest pieces designed for timeless elegance and everyday utility. Each item is crafted with uncompromising attention to detail.
                        </p>
                    </div>
                    <Link
                        to="/products"
                        className="group mt-8 md:mt-0 inline-flex items-center gap-2 font-sans font-medium tracking-wide uppercase text-sm border-b leading-relaxed border-black pb-1 hover:text-neutral-500 hover:border-neutral-500 transition-colors"
                    >
                        <span>View All</span>
                        <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    <AnimatePresence mode="popLayout">
                        {isLoading
                            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
                            : featuredProducts.map((product, index) => (
                                <ProductCard key={product.id} product={product} index={index} />
                            ))
                        }
                    </AnimatePresence>
                </div>
            </section>

            {/* Brand Ethos Section */}
            <section className="py-24 md:py-32 bg-neutral-50 px-8 md:px-16 text-center">
                <div className="max-w-3xl mx-auto">
                    <span className="block font-sans text-sm tracking-widest uppercase mb-8 text-neutral-400">Our Heritage</span>
                    <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-10">
                        "True luxury lies in the space between minimal aesthetics and absolute perfection."
                    </h2>
                    <p className="text-neutral-500 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
                        We believe in creating fewer, better things. Our collections represent a commitment to sustainable elegance—pieces that transcend seasonal trends and become lifetime companions.
                    </p>
                    <Link
                        to="#"
                        className="inline-block border border-black px-12 py-4 font-sans font-medium tracking-wide uppercase text-sm hover:bg-black hover:text-white transition-colors duration-300"
                    >
                        Discover Our Story
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
