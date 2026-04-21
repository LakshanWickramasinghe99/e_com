import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useCart } from "../context/CartContext";
import api from "../api/axios";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: "", address: "", city: "", zip: "", country: "", paymentMethod: "Card" });

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const items = cart.items.map(i => ({ product: i.product._id, quantity: i.quantity }));
      const { data } = await api.post("/orders", {
        shippingAddress: { fullName: form.fullName, address: form.address, city: form.city, zip: form.zip, country: form.country },
        paymentMethod: form.paymentMethod, items,
      });
      await clearCart();
      navigate(`/order-success/${data._id}`);
    } catch (e) {
      toast.error(e.response?.data?.message || "Order failed");
    } finally { setLoading(false); }
  };

  const total = totalPrice > 100 ? totalPrice : totalPrice + 10;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={submit} className="space-y-4 bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Shipping Details</h2>
          {[
            { name: "fullName", label: "Full Name",   ph: "John Doe" },
            { name: "address",  label: "Address",     ph: "123 Main St" },
            { name: "city",     label: "City",        ph: "Colombo" },
            { name: "zip",      label: "Postal Code", ph: "00100" },
            { name: "country",  label: "Country",     ph: "Sri Lanka" },
          ].map(({ name, label, ph }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input name={name} value={form[name]} onChange={handle} required placeholder={ph}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select name="paymentMethod" value={form.paymentMethod} onChange={handle}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
              <option value="Card">Credit / Debit Card</option>
              <option value="COD">Cash on Delivery</option>
            </select>
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition">
            {loading ? "Placing Order..." : `Place Order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cart.items.map(({ product, quantity }) => (
              <div key={product._id} className="flex justify-between text-sm text-gray-600">
                <span className="truncate pr-2">{product.name} × {quantity}</span>
                <span className="font-medium">${(product.price * quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-3 flex justify-between font-bold text-gray-800">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}