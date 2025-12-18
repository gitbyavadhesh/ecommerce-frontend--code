import { createContext, useEffect, useState } from "react";
import { getCart, addToCartBulk } from "../api/cart";
import { useAuth } from "../hooks/useAuth";

export const CartContext = createContext(null);

export default function CartProvider({ children }) {
  const { token } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await getCart();
      setCart(res.data || { products: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, [token]);

  const addBulk = async (items) => {
    // items: [{ productId, quantity }]
    await addToCartBulk({ products: items });
    await refresh();
  };

  return (
    <CartContext.Provider value={{ cart, loading, refresh, addBulk }}>
      {children}
    </CartContext.Provider>
  );
}