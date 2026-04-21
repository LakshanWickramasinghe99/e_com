import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar       from "./components/layout/Navbar";
import Footer       from "./components/layout/Footer";
import Home         from "./pages/Home";
import Shop         from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart         from "./pages/Cart";
import Checkout     from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders       from "./pages/Orders";
import Login        from "./pages/Login";
import Register     from "./pages/Register";
import Profile      from "./pages/Profile";
import AdminLayout  from "./pages/admin/AdminLayout";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders  from "./pages/admin/AdminOrders";
import AdminCategories from "./pages/admin/AdminCategories";

const Private = ({ children }) => { const { user } = useAuth(); return user ? children : <Navigate to="/login" />; };
const Admin   = ({ children }) => { const { user } = useAuth(); return user?.role === "admin" ? children : <Navigate to="/" />; };

function Shell({ children }) {
  return <div className="min-h-screen flex flex-col"><Navbar /><main className="flex-1">{children}</main><Footer /></div>;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Toaster position="top-right" />
          <Routes>
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Shell><Home /></Shell>} />
            <Route path="/shop" element={<Shell><Shop /></Shell>} />
            <Route path="/product/:id" element={<Shell><ProductDetail /></Shell>} />
            <Route path="/cart" element={<Shell><Private><Cart /></Private></Shell>} />
            <Route path="/checkout" element={<Shell><Private><Checkout /></Private></Shell>} />
            <Route path="/order-success/:id" element={<Shell><Private><OrderSuccess /></Private></Shell>} />
            <Route path="/orders" element={<Shell><Private><Orders /></Private></Shell>} />
            <Route path="/profile" element={<Shell><Private><Profile /></Private></Shell>} />
            <Route path="/admin" element={<Admin><AdminLayout /></Admin>}>
              <Route index element={<AdminProducts />} />
              <Route path="products"   element={<AdminProducts />} />
              <Route path="orders"     element={<AdminOrders />} />
              <Route path="categories" element={<AdminCategories />} />
            </Route>
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}