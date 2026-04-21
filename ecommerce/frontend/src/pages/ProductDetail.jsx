import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/common/Spinner";
import { HiStar, HiShoppingCart, HiArrowLeft } from "react-icons/hi";

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart, loading } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).finally(() => setFetching(false));
  }, [id]);

  const handleAdd = async () => {
    if (!user) return toast.error("Please login first");
    try { await addToCart(product._id, qty); toast.success("Added to cart"); }
    catch (e) { toast.error(e.response?.data?.message || "Failed"); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/products/${id}/reviews`, review);
      toast.success("Review submitted!");
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (e) { toast.error(e.response?.data?.message || "Failed"); }
  };

  if (fetching) return <Spinner />;
  if (!product) return <p className="text-center py-16 text-gray-400">Product not found</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-indigo-600 mb-6 text-sm">
        <HiArrowLeft /> Back
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm p-8">
        <div className="bg-gray-100 rounded-xl overflow-hidden h-80">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">📦</div>
          )}
        </div>
        <div>
          <p className="text-indigo-500 text-sm font-medium mb-1">{product.category?.name}</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => (
              <HiStar key={i} size={16} className={i < Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"} />
            ))}</div>
            <span className="text-sm text-gray-500">({product.numReviews} reviews)</span>
          </div>
          <p className="text-3xl font-bold text-indigo-700 mb-4">${product.price?.toFixed(2)}</p>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">{product.description}</p>
          <p className="text-sm mb-4">
            Stock: <span className={`font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
              {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
            </span>
          </p>
          <div className="flex items-center gap-3 mb-4">
            <label className="text-sm font-medium text-gray-700">Qty:</label>
            <input type="number" min="1" max={product.stock} value={qty}
              onChange={e => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
              className="w-16 border border-gray-300 rounded-lg px-2 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <button onClick={handleAdd} disabled={loading || product.stock === 0}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-xl transition">
            <HiShoppingCart size={18} /> {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-10 bg-white rounded-2xl shadow-sm p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
        {user && (
          <form onSubmit={submitReview} className="mb-8 bg-indigo-50 rounded-xl p-5">
            <h3 className="font-semibold text-gray-700 mb-3">Write a Review</h3>
            <select value={review.rating} onChange={e => setReview(p => ({ ...p, rating: Number(e.target.value) }))}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none">
              {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
            </select>
            <textarea value={review.comment} onChange={e => setReview(p => ({ ...p, comment: e.target.value }))}
              rows={3} placeholder="Your review..." required
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">Submit</button>
          </form>
        )}
        {product.reviews.length === 0 ? (
          <p className="text-gray-400 text-sm">No reviews yet. Be the first!</p>
        ) : product.reviews.map(r => (
          <div key={r._id} className="border-b border-gray-100 pb-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-sm text-gray-800">{r.name}</span>
              <div className="flex gap-0.5">{Array.from({length:5}).map((_,i)=>(
                <HiStar key={i} size={13} className={i<r.rating?"text-yellow-400":"text-gray-200"} />
              ))}</div>
            </div>
            <p className="text-sm text-gray-600">{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}