import { createContext, useEffect, useState } from "react";
import { getCart, addToCartBulk, removeFromCartApi } from "../api/cart"; // ⭐ NEW: removeFromCartApi import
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
      console.log("🔄 Cart refreshed:", res.data); // ✅ Console log
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  if (!token) {
    // ⭐ Logout पर cart empty कर दो
    setCart({ products: [] });
    return;
  }
  refresh();
}, [token]);


  // useEffect(() => {
  //   refresh();
  // }, [token]);

  // ✅ single product add
  const addToCart = async (product, quantity = 1) => {
    if (!product?._id) {
      console.warn("⚠️ Invalid product passed to addToCart:", product);
      return;
    }

    console.log("🛒 addToCart called with:", product._id, "qty:", quantity);

    const existing = cart?.products?.find((p) => p.product._id === product._id);

    if (existing) {
      console.warn("⚠️ Product already in cart, ignoring:", product._id);
      return;
    }

    const currentQty = existing ? existing.quantity : 0;
    const newQty = Math.min(currentQty + quantity, product.stock);

    console.log("📦 Current qty:", currentQty, "➡️ New qty:", newQty);

    if (newQty === currentQty) {
      alert("Stock limit reached!");
      return;
    }

    if (loading) {
      console.warn("⏳ Skipping addToCart because loading is true");
      return;
    }

    setLoading(true);
    try {
      await addToCartBulk({
        products: [{ productId: product._id, quantity: newQty }],
      });
      console.log("✅ Backend updated for product:", product._id, "qty:", newQty);

      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const addBulk = async (items) => {
    console.log("🛒 addBulk called with items:", items);
    await addToCartBulk({ products: items });
    await refresh();
  };

  // ⭐ NEW: removeFromCart function
  const removeFromCart = async (productId) => {
    console.log("🗑️ removeFromCart called with:", productId);
    await removeFromCartApi(productId); // backend call
    await refresh(); // refresh cart after removal
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        refresh,
        addBulk,
        addToCart,
        removeFromCart, // ⭐ NEW: exposed in context
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// import { createContext, useEffect, useState } from "react";
// import { getCart, addToCartBulk } from "../api/cart";
// import { useAuth } from "../hooks/useAuth";

// export const CartContext = createContext(null);

// export default function CartProvider({ children }) {
//   const { token } = useAuth();
//   const [cart, setCart] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const refresh = async () => {
//     if (!token) return;
//     setLoading(true);
//     try {
//       const res = await getCart();
//       setCart(res.data || { products: [] });
//       console.log("🔄 Cart refreshed:", res.data); // ✅ Console log
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     refresh();
//   }, [token]);

//   // ✅ single product add
//   const addToCart = async (product, quantity = 1) => {
//     // 🔴 Guard: invalid product
//     if (!product?._id) {
//       console.warn("⚠️ Invalid product passed to addToCart:", product);
//       return;
//     }

//     console.log("🛒 addToCart called with:", product._id, "qty:", quantity);

//     const existing = cart?.products?.find((p) => p.product._id === product._id);

//     // 🔴 Guard: agar product already cart me hai to ignore
//     if (existing) {
//       console.warn("⚠️ Product already in cart, ignoring:", product._id);
//       return;
//     }

//     const currentQty = existing ? existing.quantity : 0;
//     const newQty = Math.min(currentQty + quantity, product.stock);

//     console.log("📦 Current qty:", currentQty, "➡️ New qty:", newQty);

//     if (newQty === currentQty) {
//       alert("Stock limit reached!");
//       return;
//     }

//     // 🔴 Guard: prevent duplicate backend calls
//     if (loading) {
//       console.warn("⏳ Skipping addToCart because loading is true");
//       return;
//     }

//     setLoading(true); // 🔴 Mark loading before backend call
//     try {
//       await addToCartBulk({
//         products: [{ productId: product._id, quantity: newQty }],
//       });
//       console.log("✅ Backend updated for product:", product._id, "qty:", newQty);

//       await refresh();
//     } finally {
//       setLoading(false); // 🔴 Reset loading after refresh
//     }
//   };

//   const addBulk = async (items) => {
//     console.log("🛒 addBulk called with items:", items);
//     await addToCartBulk({ products: items });
//     await refresh();
//   };

//   return (
//     <CartContext.Provider value={{ cart, loading, refresh, addBulk, addToCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// }