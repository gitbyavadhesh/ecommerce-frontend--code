import axios from "axios";
import { getToken, clearAuth } from "../utils/storage";




const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json"   // 👈 ye zaroori hai
  }
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  console.log("Token after login:", getToken());
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      clearAuth();
     
     window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default axiosClient;