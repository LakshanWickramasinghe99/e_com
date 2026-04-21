import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";
const Ctx = createContext(null);
export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart]       = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) { setCart({ items: [] }); return; }
    try { const { data } = await api.get("/cart"); setCart(data); } catch {}
  };
  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    setLoading(true);
    const { data } = await api.post("/cart", { productId, quantity });
    setCart(data); setLoading(false); return data;
  };
  const updateItem = async (productId, quantity) => {
    const { data } = await api.put(`/cart/${productId}`, { quantity });
    setCart(data);
  };
  const removeItem = async (productId) => {
    await api.delete(`/cart/${productId}`);
    setCart(p => ({ ...p, items: p.items.filter(i => i.product._id !== productId) }));
  };
  const clearCart = async () => { await api.delete("/cart/clear"); setCart({ items: [] }); };

  const totalItems = cart.items?.reduce((s, i) => s + i.quantity, 0) || 0;
  const totalPrice = cart.items?.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0) || 0;

  return <Ctx.Provider value={{ cart, loading, addToCart, updateItem, removeItem, clearCart, totalItems, totalPrice, fetchCart }}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);