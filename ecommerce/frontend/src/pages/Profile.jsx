import { useState } from "react";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

export default function Profile() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name||"", email: user?.email||"", password: "" });
  const [loading, setLoading] = useState(false);
  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;
      await api.put("/users/profile", payload);
      toast.success("Updated! Please sign in again."); setTimeout(logout, 1500);
    } catch (e) { toast.error(e.response?.data?.message || "Failed"); }
    finally { setLoading(false); }
  };
  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold">{user?.name?.charAt(0).toUpperCase()}</div>
          <div><p className="font-semibold text-gray-800">{user?.name}</p><p className="text-sm text-gray-500">{user?.email}</p></div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          {[{name:"name",type:"text",label:"Name"},{name:"email",type:"email",label:"Email"},{name:"password",type:"password",label:"New Password (optional)",ph:"Leave blank to keep current"}].map(({name,type,label,ph})=>(
            <div key={name}><label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input name={name} type={type} value={form[name]} onChange={handle} placeholder={ph||""} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" /></div>
          ))}
          <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60">{loading?"Saving...":"Save Changes"}</button>
        </form>
      </div>
    </div>
  );
}