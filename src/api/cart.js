import client from "./axiosClient";

export const getCart = () => client.get("/api/cart1/getcart1");
// payload: { products: [{ productId, quantity }, ...] }
export const addToCartBulk = (payload) => client.post("/api/cart1/addcart1", payload);
// ⭐ NEW: Remove single product from cart
export const removeFromCartApi = (productId) =>
  client.delete(`/api/cart1/removecart1/${productId}`);


