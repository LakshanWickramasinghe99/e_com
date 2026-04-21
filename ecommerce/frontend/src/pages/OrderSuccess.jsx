import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import Spinner from "../components/common/Spinner";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  useEffect(() => { api.get(`/orders/${id}`).then(({ data }) => setOrder(data)); }, [id]);
  if (!order) return <Spinner />;
  return (
    <div className="max-w-xl mx-auto py-20 px-4 text-center">
      <div className="text-6xl mb-4">✅</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed!</h1>
      <p className="text-gray-500 mb-2">Order ID: <span className="font-mono text-indigo-600 text-sm">{order._id}</span></p>
      <p className="text-gray-500 mb-8">Total: <span className="font-bold">${order.totalPrice?.toFixed(2)}</span></p>
      <div className="flex gap-4 justify-center">
        <Link to="/orders" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition">My Orders</Link>
        <Link to="/shop"   className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-xl hover:bg-gray-50 transition">Continue Shopping</Link>
      </div>
    </div>
  );
}