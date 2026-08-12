import { NavLink, Outlet } from "react-router-dom";
import { FiHome, FiImage, FiShoppingBag, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all
     ${isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"}`;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="px-6 py-5 text-2xl font-serif font-bold">
          🎨 Art Admin
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <NavLink to="/admin/dashboard" className={navClass}>
            <FiHome /> Dashboard
          </NavLink>

          <NavLink to="/admin/paintings" className={navClass}>
            <FiImage /> Paintings
          </NavLink>

          <NavLink to="/admin/orders" className={navClass}>
            <FiShoppingBag /> Orders
          </NavLink>
        </nav>

        <button
          onClick={logout}
          className="m-4 flex items-center gap-2 text-red-600"
        >
          <FiLogOut /> Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1">
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
          <h1 className="font-serif text-lg">Admin Dashboard</h1>
          <span className="text-sm font-medium">{user?.name}</span>
        </header>

        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;
