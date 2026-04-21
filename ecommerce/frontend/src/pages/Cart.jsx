import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { HiTrash, HiShoppingCart } from "react-icons/hi";

export default function Cart() {
  const { cart, updateItem, removeItem, totalPrice } = useCart();
  const navigate = useNavigate();

  if (!cart.items?.length) return (
    <div className="max-w-2xl mx-auto py-24 text-center">
      <HiShoppingCart size={60} className="mx-auto text-gray-200 mb-4" />
      <h2 className="text-xl font-semibold text-gray-600">Your cart is empty</h2>
      <Link to="/shop" className="mt-4 inline-block bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700">Browse Products</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map(({ product, quantity }) => (
            <div key={product._id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center">
              <div className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                {product.image ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-3xl">📦</div>}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-sm">{product.name}</h3>
                <p className="text-indigo-600 font-bold mt-1">${product.price?.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateItem(product._id, quantity - 1)} className="w-7 h-7 rounded border text-gray-600 hover:bg-gray-100">-</button>
                <span className="text-sm font-medium w-6 text-center">{quantity}</span>
                <button onClick={() => updateItem(product._id, quantity + 1)} disabled={quantity >= product.stock} className="w-7 h-7 rounded border text-gray-600 hover:bg-gray-100 disabled:opacity-40">+</button>
              </div>
              <p className="font-semibold text-gray-700 w-16 text-right">${(product.price * quantity).toFixed(2)}</p>
              <button onClick={() => removeItem(product._id)} className="text-gray-300 hover:text-red-500 transition"><HiTrash size={18} /></button>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex justify-between"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className={totalPrice > 100 ? "text-green-600" : ""}>{totalPrice > 100 ? "Free" : "$10.00"}</span></div>
            <div className="flex justify-between font-bold text-gray-800 text-base pt-2 border-t">
              <span>Total</span><span>${(totalPrice > 100 ? totalPrice : totalPrice + 10).toFixed(2)}</span>
            </div>
          </div>
          <button onClick={() => navigate("/checkout")} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition">
            Proceed to Checkout
          </button>
          <Link to="/shop" className="block text-center text-sm text-indigo-600 hover:underline mt-3">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}