import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { HiShoppingCart, HiUser, HiLogout } from "react-icons/hi";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems }   = useCart();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">ShopMern</Link>
        <div className="flex items-center gap-6">
          <Link to="/shop"   className="text-sm text-gray-600 hover:text-indigo-600 font-medium">Shop</Link>
          {user?.role === "admin" && (
            <Link to="/admin" className="text-sm text-gray-600 hover:text-indigo-600 font-medium">Admin</Link>
          )}
          {user ? (
            <>
              <Link to="/orders"  className="text-sm text-gray-600 hover:text-indigo-600">Orders</Link>
              <Link to="/profile" className="flex items-center gap-1 text-sm text-gray-600 hover:text-indigo-600">
                <HiUser size={16} />{user.name}
              </Link>
              <Link to="/cart" className="relative">
                <HiShoppingCart size={22} className="text-gray-700 hover:text-indigo-600" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{totalItems}</span>
                )}
              </Link>
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500"><HiLogout size={18} /></button>
            </>
          ) : (
            <Link to="/login" className="bg-indigo-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-indigo-700">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}