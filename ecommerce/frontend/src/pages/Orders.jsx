import { useEffect, useState } from "react";
import api from "../api/axios";
import Spinner from "../components/common/Spinner";
import { Link } from "react-router-dom";

const STATUS_COLOR = { pending:"bg-yellow-100 text-yellow-700", processing:"bg-blue-100 text-blue-700", shipped:"bg-purple-100 text-purple-700", delivered:"bg-green-100 text-green-700", cancelled:"bg-red-100 text-red-700" };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/orders/my").then(({ data }) => setOrders(data)).finally(() => setLoading(false)); }, []);
  if (loading) return <Spinner />;
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>
      {orders.length === 0 ? <p className="text-gray-400 text-center py-16">No orders yet.</p> : (
        <div className="space-y-4">
          {orders.map(o => (
            <Link to={`/order-success/${o._id}`} key={o._id} className="block bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-gray-400 mb-1">{o._id}</p>
                  <p className="font-semibold text-gray-800">{o.items.length} item(s) — <span className="text-indigo-700">${o.totalPrice?.toFixed(2)}</span></p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(o.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${STATUS_COLOR[o.status]}`}>{o.status}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}