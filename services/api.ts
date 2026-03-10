import Constants from 'expo-constants';

// Use the local IP address found in previous logs or a fallback
const API_BASE_URL = 'http://192.168.43.86:3000/api';

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    imageBase64: string | null;
}

export interface Order {
    id: string;
    total: number;
    status: string;
    createdAt: string;
}

export const api = {
    async getProducts(): Promise<Product[]> {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json();
    },

    async getProduct(id: string): Promise<Product> {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        return response.json();
    },

    async createOrder(items: { productId: string; quantity: number }[]): Promise<Order> {
        const total = 0; // The API should handle total calculation or we pass it
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items, total }),
        });
        if (!response.ok) throw new Error('Failed to create order');
        return response.json();
    }
};
