export type Gender = 'men' | 'women';

export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    gender: Gender;
    images: string[];
    description: string;
    sizes: string[];
    isNew: boolean;
    collection: string;
}
