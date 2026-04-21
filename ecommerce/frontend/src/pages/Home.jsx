import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/products/ProductCard";
import Spinner from "../components/common/Spinner";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    api.get("/products?featured=true&limit=8")
      .then(({ data }) => setFeatured(data.products))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">Shop the Best Products</h1>
          <p className="text-indigo-200 text-lg mb-8">Discover thousands of products at great prices, delivered to your door.</p>
          <Link to="/shop" className="bg-white text-indigo-700 font-bold px-8 py-3 rounded-full hover:bg-indigo-50 transition text-lg">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { icon: "🚚", title: "Free Shipping",     desc: "On orders over $100" },
          { icon: "🔒", title: "Secure Payment",    desc: "100% protected checkout" },
          { icon: "↩️",  title: "Easy Returns",     desc: "30-day return policy" },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-3">{icon}</div>
            <h3 className="font-semibold text-gray-800">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">{desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
          <Link to="/shop" className="text-indigo-600 hover:underline text-sm font-medium">View All</Link>
        </div>
        {loading ? <Spinner /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}