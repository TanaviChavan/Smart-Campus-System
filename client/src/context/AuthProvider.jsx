// In file: src/context/AuthProvider.js

import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { AuthContext } from "./AuthContext";
// import { useNavigate } from "react-router-dom"; // ❌ We don't need this here anymore. Remove it.

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      axiosClient
        .get("/profile")
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
          delete axiosClient.defaults.headers.common['Authorization'];
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await axiosClient.post("/auth/login", { email, password });
    const { token, user: userFromLogin } = res.data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userFromLogin));
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userFromLogin);
    return userFromLogin;
  };

  const register = async (payload) => {
    const res = await axiosClient.post("/auth/register", payload);
    const { token, user: userFromReg } = res.data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userFromReg));
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userFromReg);
    return userFromReg;
  };

  // ✅ This is the correct logout function. It only manages state.
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    delete axiosClient.defaults.headers.common['Authorization'];
  };

  const value = { user, setUser, login, register, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;