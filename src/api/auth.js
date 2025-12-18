import client from "./axiosClient";

export const register = (payload) => client.post("/api/auth/register", payload);
export const login = (payload) => client.post("/api/auth/login", payload);
export const getUser = () => client.post("/api/auth/getuser");
