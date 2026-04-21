import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import Spinner from "../../components/common/Spinner";

const STATUS_COLOR = { pending:"bg-yellow-100 text-yellow-700", processing:"bg-blue-100 text-blue-700", shipped:"bg-purple-100 text-purple-700", delivered:"bg-green-100 text-green-700", cancelled:"bg-red-100 text-red-700" };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/orders").then(({data})=>setOrders(data)).finally(()=>setLoading(false)); }, []);

  const updateStatus = async (id, status) => {
    try { const {data} = await api.put(`/orders/${id}/status`, { status }); setOrders(p=>p.map(o=>o._id===id?data:o)); toast.success("Status updated"); }
    catch { toast.error("Update failed"); }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-700 mb-5">Orders ({orders.length})</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>{["Order ID","Customer","Total","Items","Status","Update"].map(h=><th key={h} className="px-4 py-3 text-left font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map(o=>(
              <tr key={o._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs text-gray-400">{o._id.slice(-8)}</td>
                <td className="px-4 py-3 text-gray-700">{o.user?.name}<br/><span className="text-xs text-gray-400">{o.user?.email}</span></td>
                <td className="px-4 py-3 font-bold text-indigo-700">${o.totalPrice?.toFixed(2)}</td>
                <td className="px-4 py-3 text-gray-500">{o.items.length}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${STATUS_COLOR[o.status]}`}>{o.status}</span></td>
                <td className="px-4 py-3">
                  <select value={o.status} onChange={e=>updateStatus(o._id,e.target.value)}
                    className="border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none">
                    {["pending","processing","shipped","delivered","cancelled"].map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}