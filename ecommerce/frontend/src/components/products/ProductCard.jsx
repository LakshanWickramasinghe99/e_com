import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { HiShoppingCart, HiStar } from "react-icons/hi";

export default function ProductCard({ product }) {
  const { addToCart, loading } = useCart();
  const { user } = useAuth();

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please login first");
    try { await addToCart(product._id, 1); toast.success("Added to cart"); }
    catch { toast.error("Failed to add to cart"); }
  };

  return (
    <Link to={`/product/${product._id}`} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col">
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-5xl">📦</div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-indigo-500 font-medium mb-1">{product.category?.name}</p>
        <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-1 line-clamp-2">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <HiStar className="text-yellow-400" size={14} />
          <span className="text-xs text-gray-500">{product.rating?.toFixed(1)} ({product.numReviews})</span>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-indigo-700">${product.price?.toFixed(2)}</span>
          <button onClick={handleAdd} disabled={loading || product.stock === 0}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs px-3 py-1.5 rounded-lg transition">
            <HiShoppingCart size={14} /> Add
          </button>
        </div>
      </div>
    </Link>
  );
}