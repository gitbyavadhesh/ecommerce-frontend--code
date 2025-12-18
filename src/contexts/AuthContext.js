import { createContext, useEffect, useState } from "react";
import { login as loginApi, register as registerApi, getUser as getUserApi } from "../api/auth";
import { setAuth, getToken, getUser as getStoredUser, clearAuth } from "../utils/storage";
import { decodeToken } from "../utils/jwt";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(getToken());
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = getToken();
    console.log("Token on mount:", t);
    if (!t) return;
    const decoded = decodeToken(t);
    // Try to fetch user profile (password excluded)
    setLoading(true);
    getUserApi()
      .then((res) => {
        const profile = res.data;
        setUser({ ...profile, isAdmin: decoded?.isAdmin || false });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const login = async ({email, password}) => {
    setLoading(true);
    try {
      const res = await loginApi({ email, password });
       // 👇 yahan lagao
    console.log("Login response:", res.data);

      const t = res.data.token;
      const decoded = decodeToken(t);
      setAuth(t);
      setToken(t);
      console.log("Token after login (from storage):", getToken());

      // get user details
      const me = await getUserApi();
      const profile = me.data;
      const merged = { ...profile, isAdmin: decoded?.isAdmin || false };
      setUser(merged);
      setAuth(t, merged);
      return merged;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await registerApi(payload);
      return res.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAuth();
    setToken(null);
    setUser(null);
     navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
