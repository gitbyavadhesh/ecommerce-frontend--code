import client from "./axiosClient";

export const getCart = () => client.get("/api/cart1/getcart1");
// payload: { products: [{ productId, quantity }, ...] }
export const addToCartBulk = (payload) => client.post("/api/cart1/addcart1", payload);

