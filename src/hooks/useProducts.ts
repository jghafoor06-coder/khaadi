import { useState, useEffect } from 'react';
import type { Product, Gender } from '../types/product';
import { productService } from '../services/productService';

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                const data = await productService.getAllProducts();
                setProducts(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch products'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return { products, isLoading, error };
};

export const useProduct = (id: string | undefined) => {
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                setIsLoading(true);
                const data = await productService.getProductById(id);
                setProduct(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch product'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    return { product, isLoading, error };
};

export const useCategoryProducts = (category: string) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            if (!category) return;
            try {
                setIsLoading(true);
                const data = await productService.getProductsByCategory(category);
                setProducts(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch category products'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [category]);

    return { products, isLoading, error };
};

export const useGenderProducts = (gender: Gender) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            if (!gender) return;
            try {
                setIsLoading(true);
                const data = await productService.getProductsByGender(gender);
                setProducts(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to fetch gender products'));
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [gender]);

    return { products, isLoading, error };
};

export const useSearchProducts = (query: string) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                // Only trigger search if query is at least 2 characters, otherwise return all
                if (query.trim().length >= 2) {
                    const data = await productService.searchProducts(query);
                    setProducts(data);
                } else {
                    // Fallback to all or empty based on preference. Let's return all.
                    const data = await productService.getAllProducts();
                    setProducts(data);
                }
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Failed to search products'));
            } finally {
                setIsLoading(false);
            }
        };

        const timerId = setTimeout(() => {
            fetchProducts();
        }, 300); // 300ms debounce

        return () => clearTimeout(timerId);
    }, [query]);

    return { products, isLoading, error };
};
