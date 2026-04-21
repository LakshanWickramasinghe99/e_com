import { Outlet, NavLink } from "react-router-dom";

const links = [
  { to: "/admin/products",   label: "Products" },
  { to: "/admin/orders",     label: "Orders" },
  { to: "/admin/categories", label: "Categories" },
];

export default function AdminLayout() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>
      <div className="flex gap-2 mb-8 border-b border-gray-200">
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `px-5 py-2 text-sm font-medium border-b-2 -mb-px transition ${isActive ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-indigo-600"}`}>
            {label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  );
}