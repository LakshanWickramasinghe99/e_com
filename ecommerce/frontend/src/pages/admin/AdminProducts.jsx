import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import Spinner from "../../components/common/Spinner";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";

const empty = { name:"", description:"", price:"", stock:"", category:"", isFeatured:false };

export default function AdminProducts() {
  const [products,    setProducts]   = useState([]);
  const [categories,  setCategories] = useState([]);
  const [loading,     setLoading]    = useState(true);
  const [saving,      setSaving]     = useState(false);
  const [showForm,    setShowForm]   = useState(false);
  const [editing,     setEditing]    = useState(null);
  const [form,        setForm]       = useState(empty);
  const [image,       setImage]      = useState(null);

  const load = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([api.get("/products?limit=100"), api.get("/categories")]);
    setProducts(p.data.products); setCategories(c.data); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setImage(null); setShowForm(true); };
  const openEdit   = (p)  => { setEditing(p); setForm({ name:p.name, description:p.description, price:p.price, stock:p.stock, category:p.category?._id||"", isFeatured:p.isFeatured }); setImage(null); setShowForm(true); };

  const submit = async (e) => {
    e.preventDefault(); setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => fd.append(k, v));
    if (image) fd.append("image", image);
    try {
      if (editing) { await api.put(`/products/${editing._id}`, fd); toast.success("Product updated"); }
      else         { await api.post("/products", fd); toast.success("Product created"); }
      setShowForm(false); load();
    } catch (e) { toast.error(e.response?.data?.message || "Failed"); }
    finally { setSaving(false); }
  };

  const del = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`); toast.success("Deleted"); load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-700">Products ({products.length})</h2>
        <button onClick={openCreate} className="flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"><HiPlus size={16}/>Add Product</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h3 className="font-semibold text-gray-800">{editing?"Edit":"Add"} Product</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 text-2xl">&times;</button>
            </div>
            <form onSubmit={submit} className="px-6 py-5 space-y-3">
              {[{name:"name",label:"Name",type:"text"},{name:"description",label:"Description",type:"textarea"},{name:"price",label:"Price",type:"number"},{name:"stock",label:"Stock",type:"number"}].map(({name,label,type})=>(
                <div key={name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  {type==="textarea"
                    ? <textarea name={name} value={form[name]} onChange={e=>setForm(p=>({...p,[name]:e.target.value}))} rows={3} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"/>
                    : <input name={name} type={type} value={form[name]} onChange={e=>setForm(p=>({...p,[name]:e.target.value}))} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"/>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none">
                  <option value="">Select category</option>
                  {categories.map(c=><option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} className="text-sm text-gray-600"/>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={form.isFeatured} onChange={e=>setForm(p=>({...p,isFeatured:e.target.checked}))} />
                Featured product
              </label>
              <button type="submit" disabled={saving} className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60">{saving?"Saving...":"Save"}</button>
            </form>
          </div>
        </div>
      )}

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>{["Image","Name","Price","Stock","Category","Featured","Actions"].map(h=><th key={h} className="px-4 py-3 text-left font-medium">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p=>(
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3"><div className="w-10 h-10 rounded bg-gray-100 overflow-hidden">{p.image?<img src={p.image} alt="" className="w-full h-full object-cover"/>:<span className="flex items-center justify-center h-full text-lg">📦</span>}</div></td>
                  <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate">{p.name}</td>
                  <td className="px-4 py-3 text-indigo-700 font-semibold">${p.price}</td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.stock>0?"bg-green-100 text-green-700":"bg-red-100 text-red-500"}`}>{p.stock}</span></td>
                  <td className="px-4 py-3 text-gray-500">{p.category?.name}</td>
                  <td className="px-4 py-3">{p.isFeatured?<span className="text-yellow-500 font-bold">★</span>:"-"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={()=>openEdit(p)} className="text-gray-400 hover:text-indigo-600"><HiPencil size={16}/></button>
                      <button onClick={()=>del(p._id)}  className="text-gray-400 hover:text-red-500"><HiTrash size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}