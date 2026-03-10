import productsData from '../data/products.json';
import type { Product, Gender } from '../types/product';

// Cast the dummy data to the Product type
const products: Product[] = productsData as unknown as Product[];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const SIMULATED_DELAY = 600;

export const productService = {
    async getAllProducts(): Promise<Product[]> {
        await delay(SIMULATED_DELAY);
        return products;
    },

    async getProductById(id: string): Promise<Product | undefined> {
        await delay(SIMULATED_DELAY);
        return products.find(p => p.id === id);
    },

    async getProductsByCategory(category: string): Promise<Product[]> {
        await delay(SIMULATED_DELAY);
        return products.filter(
            p => p.category.toLowerCase() === category.toLowerCase()
        );
    },

    async getProductsByGender(gender: Gender): Promise<Product[]> {
        await delay(SIMULATED_DELAY);
        return products.filter(
            p => p.gender.toLowerCase() === gender.toLowerCase()
        );
    },

    async getNewArrivals(): Promise<Product[]> {
        await delay(SIMULATED_DELAY);
        return products.filter(p => p.isNew);
    },

    async searchProducts(query: string): Promise<Product[]> {
        await delay(SIMULATED_DELAY);
        const lowerQuery = query.toLowerCase();
        return products.filter(
            p =>
                p.name.toLowerCase().includes(lowerQuery) ||
                p.category.toLowerCase().includes(lowerQuery) ||
                p.collection.toLowerCase().includes(lowerQuery)
        );
    }
};
