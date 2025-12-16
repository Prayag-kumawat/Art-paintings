import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // SIGN UP
  const signup = async (data) => {
    const res = await api.post("/auth/signup", data);
    setUser(res.data.user);
  };

  // SIGN IN
  const signin = async (data) => {
    const res = await api.post("/auth/signin", data);
    setUser(res.data.user);
  };

  // SIGN OUT
  const signout = async () => {
    await api.post("/auth/signout");
    setUser(null);
  };

  // CHECK AUTH (COOKIE BASED)
  const checkAuth = async () => {
    try {
      const res = await api.get("/auth/check-auth");
      setUser(res.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signup, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
