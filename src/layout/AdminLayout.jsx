import { NavLink, Outlet } from "react-router-dom";
import { FiHome, FiImage, FiShoppingBag, FiUsers } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex bg-[#f8f6f3]">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 font-serif text-xl font-bold text-slate-700">
          Admin Panel
        </div>

        <nav className="flex flex-col gap-2 px-4 text-sm font-semibold text-slate-600">
          <NavLink
            to="/admin/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
          >
            <FiHome /> Dashboard
          </NavLink>

          <NavLink
            to="/admin/paintings"
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
          >
            <FiImage /> Paintings
          </NavLink>

          <NavLink
            to="/admin/orders"
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
          >
            <FiShoppingBag /> Orders
          </NavLink>

          <NavLink
            to="/admin/users"
            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
          >
            <FiUsers /> Users
          </NavLink>
        </nav>
      </aside>

      {/* CONTENT */}
      <main className="flex-1">
        {/* TOP BAR */}
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
          <h1 className="font-serif text-lg">
            Welcome, <span className="font-semibold">{user?.name}</span>
          </h1>
        </div>

        {/* PAGE CONTENT */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
