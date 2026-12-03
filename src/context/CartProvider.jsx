import React, { useCallback, useMemo } from 'react';
import { CartContext } from './cart-context';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function CartProvider({ children }) {
    const [cart, setCart] = useLocalStorage('campuseats-cart', []);
    const [orders, setOrders] = useLocalStorage('campuseats-orders', []);
    const [favourites, setFavourites] = useLocalStorage(
        'campuseats-favourites',
        []
    );

    const toggleFavourite = useCallback((itemId) => {
        setFavourites((prev) =>
            prev.includes(itemId)
                ? prev.filter((id) => id !== itemId)
                : [...prev, itemId]
        );
    }, [setFavourites]);

    const addToCart = useCallback((item, note = '') => {
        setCart((prevCart) => {
            const existingIdx = prevCart.findIndex(
                (line) => line.item.id === item.id
            );

            if (existingIdx > -1) {
                const newCart = [...prevCart];

                newCart[existingIdx] = {
                    ...newCart[existingIdx],
                    qty: newCart[existingIdx].qty + 1,
                    note: note || newCart[existingIdx].note,
                };

                return newCart;
            }

            return [...prevCart, { item, qty: 1, note }];
        });
    }, [setCart]);

    const changeQty = useCallback((itemId, delta) => {
        setCart((prevCart) =>
            prevCart
                .map((line) => {
                    if (line.item.id === itemId) {
                        const newQty = line.qty + delta;
                        return newQty > 0
                            ? { ...line, qty: newQty }
                            : null;
                    }
                    return line;
                })
                .filter(Boolean)
        );
    }, [setCart]);

    const removeFromCart = useCallback((itemId) => {
        setCart((prevCart) =>
            prevCart.filter((line) => line.item.id !== itemId)
        );
    }, [setCart]);

    const clearCart = useCallback(() => {
        setCart([]);
    }, [setCart]);

    const placeOrder = useCallback((orderDetails) => {
        const newOrder = {
            id: `ORD-${Date.now()}`,
            items: cart,
            total: cart.reduce(
                (acc, line) => acc + line.item.price * line.qty,
                0
            ),
            ...orderDetails,
            date: new Date().toISOString(),
        };

        setOrders((prevOrders) => [newOrder, ...prevOrders]);
        setCart([]);

        return newOrder;
    }, [cart, setOrders, setCart]);

    const value = useMemo(() => {
        const count = cart.reduce((acc, line) => acc + line.qty, 0);

        const total = cart.reduce(
            (acc, line) => acc + line.item.price * line.qty,
            0
        );

        return {
            cart,
            orders,
            favourites,
            count,
            total,
            toggleFavourite,
            addToCart,
            changeQty,
            removeFromCart,
            clearCart,
            placeOrder,
        };
    }, [
        cart,
        orders,
        favourites,
        toggleFavourite,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
        placeOrder,
    ]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}