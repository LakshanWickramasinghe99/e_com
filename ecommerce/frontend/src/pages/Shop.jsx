import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import ProductCard from "../components/products/ProductCard";
import Spinner from "../components/common/Spinner";
import { HiSearch } from "react-icons/hi";

export default function Shop() {
  const [products,    setProducts]   = useState([]);
  const [categories,  setCategories] = useState([]);
  const [loading,     setLoading]    = useState(true);
  const [pagination,  setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: "", category: "", minPrice: "", maxPrice: "" });
  const [page, setPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    const params = { page, limit: 12, ...Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) };
    const { data } = await api.get("/products", { params });
    setProducts(data.products);
    setPagination({ page: data.page, pages: data.pages, total: data.total });
    setLoading(false);
  }, [filters, page]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { api.get("/categories").then(({ data }) => setCategories(data)); }, []);

  const handleFilter = (e) => { setFilters(p => ({ ...p, [e.target.name]: e.target.value })); setPage(1); };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">All Products <span className="text-gray-400 text-lg font-normal">({pagination.total})</span></h1>
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input name="search" value={filters.search} onChange={handleFilter} placeholder="Search products..."
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>
        <select name="category" value={filters.category} onChange={handleFilter}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">All Categories</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input name="minPrice" type="number" placeholder="Min $" value={filters.minPrice} onChange={handleFilter}
          className="w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <input name="maxPrice" type="number" placeholder="Max $" value={filters.maxPrice} onChange={handleFilter}
          className="w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>
      {loading ? <Spinner /> : products.length === 0 ? (
        <p className="text-center text-gray-400 py-16 text-lg">No products found</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
          {pagination.pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition ${page === p ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-indigo-50 border"}`}>
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}