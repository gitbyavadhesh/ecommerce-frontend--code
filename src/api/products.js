import client from "./axiosClient";

export const fetchAllProducts = () => client.get("/api/products/allproducts");
export const fetchProductById = (id) => client.get(`/api/products/getproduct/${id}`);
export const addProduct = (payload) => client.post("/api/products/addnewproducts", payload);
export const updateProduct = (id, payload) => client.put(`/api/products/updateproducts/${id}`, payload);
export const deleteProduct = (id) => client.delete(`/api/products/deleteproducts/${id}`);
