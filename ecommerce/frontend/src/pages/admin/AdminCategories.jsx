import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({ name:"", description:"" });
  const [editing, setEditing] = useState(null);

  const load = () => api.get("/categories").then(({data})=>setCats(data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/categories/${editing._id}`, form); toast.success("Updated"); setEditing(null); }
      else         { await api.post("/categories", form); toast.success("Created"); }
      setForm({ name:"", description:"" }); load();
    } catch (e) { toast.error(e.response?.data?.message || "Failed"); }
  };

  const del = async (id) => {
    if (!window.confirm("Delete?")) return;
    await api.delete(`/categories/${id}`); toast.success("Deleted"); load();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-xl font-bold text-gray-700 mb-4">{editing?"Edit":"Add"} Category</h2>
        <form onSubmit={submit} className="bg-white rounded-xl shadow-sm p-6 space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} rows={2}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" /></div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm hover:bg-indigo-700">{editing?"Update":"Add Category"}</button>
            {editing && <button type="button" onClick={()=>{setEditing(null);setForm({name:"",description:""})}} className="px-4 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>}
          </div>
        </form>
      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-700 mb-4">All Categories</h2>
        <div className="space-y-3">
          {cats.map(c=>(
            <div key={c._id} className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
              <div><p className="font-medium text-gray-800">{c.name}</p><p className="text-xs text-gray-400">{c.description}</p></div>
              <div className="flex gap-2">
                <button onClick={()=>{setEditing(c);setForm({name:c.name,description:c.description||""})}} className="text-gray-400 hover:text-indigo-600"><HiPencil size={16}/></button>
                <button onClick={()=>del(c._id)} className="text-gray-400 hover:text-red-500"><HiTrash size={16}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}