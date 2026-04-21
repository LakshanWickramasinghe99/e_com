import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error("Passwords do not match");
    setLoading(true);
    try { await register(form.name, form.email, form.password); toast.success("Account created!"); navigate("/"); }
    catch (e) { toast.error(e.response?.data?.message || "Registration failed"); }
    finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        <div className="text-center mb-8"><h1 className="text-3xl font-bold text-indigo-600">ShopMern</h1><p className="text-gray-500 text-sm mt-1">Create your account</p></div>
        <form onSubmit={submit} className="space-y-4">
          {[{name:"name",type:"text",label:"Full Name",ph:"Your name"},{name:"email",type:"email",label:"Email",ph:"you@email.com"},{name:"password",type:"password",label:"Password",ph:"Min 6 chars"},{name:"confirm",type:"password",label:"Confirm Password",ph:"Repeat password"}].map(({name,type,label,ph})=>(
            <div key={name}><label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input name={name} type={type} value={form[name]} onChange={handle} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" placeholder={ph} /></div>
          ))}
          <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60">{loading?"Creating...":"Create Account"}</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">Have an account? <Link to="/login" className="text-indigo-600 font-medium hover:underline">Sign in</Link></p>
      </div>
    </div>
  );
}