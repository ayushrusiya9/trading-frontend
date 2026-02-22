import { createContext, useContext, useState } from "react";
import api from "../api/Api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("access_token") || null);

  const loginUser = async (email, password) => {
    const res = await api.post("/login", { email, password });

    const accessToken = res.data.access_token;

    localStorage.setItem("access_token", accessToken);
    setToken(accessToken);

    return res.data;
  };

  const signupUser = async (name, email, password) => {
    const res = await api.post("/signup", { name, email, password });
    return res.data;
  };

  const logoutUser = () => {
    localStorage.removeItem("access_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loginUser, signupUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
