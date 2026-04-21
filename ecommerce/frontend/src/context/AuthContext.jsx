import { createContext, useContext, useState } from "react";
import api from "../api/axios";
const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const save = (data) => { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data)); setUser(data); };
  const login    = async (email, password) => { const { data } = await api.post("/auth/login", { email, password }); save(data); return data; };
  const register = async (name, email, password) => { const { data } = await api.post("/auth/register", { name, email, password }); save(data); return data; };
  const logout   = () => { localStorage.clear(); setUser(null); };
  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);