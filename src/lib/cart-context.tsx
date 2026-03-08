"use client"

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ProductDetail } from '@/types/product';
import { toast } from 'sonner';

// Extend ProductDetail to include quantity for the cart
export type CartItem = ProductDetail & {
    quantity: number;
};

interface CartContextType {
    items: CartItem[];
    addToCart: (product: ProductDetail) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    isLoading: boolean;
    setGlobalLoading: (loading: boolean) => void;
    cartCount: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Hydrate cart from localStorage on mount
    useEffect(() => {
        setIsMounted(true);
        const savedCart = localStorage.getItem('websellweb-cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Persist cart to localStorage on change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('websellweb-cart', JSON.stringify(items));
        }
    }, [items, isMounted]);

    const addToCart = (product: ProductDetail) => {
        setItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setItems(prev => prev.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setItems([]);
    };

    const setGlobalLoading = (loading: boolean) => {
        setIsLoading(loading);
    };

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            items,
            addToCart,
            removeFromCart,
            clearCart,
            isLoading,
            setGlobalLoading,
            cartCount,
            subtotal
        }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
