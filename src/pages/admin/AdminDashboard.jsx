import { FiImage, FiShoppingBag, FiUsers } from "react-icons/fi";

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-serif mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* TOTAL PAINTINGS */}
        <div className="bg-white p-6 rounded shadow">
          <div className="flex items-center gap-4">
            <FiImage size={26} />
            <div>
              <p className="text-sm text-gray-500">Total Paintings</p>
              <h2 className="text-2xl font-bold">12</h2>
            </div>
          </div>
        </div>

        {/* TOTAL ORDERS */}
        <div className="bg-white p-6 rounded shadow">
          <div className="flex items-center gap-4">
            <FiShoppingBag size={26} />
            <div>
              <p className="text-sm text-gray-500">Orders</p>
              <h2 className="text-2xl font-bold">5</h2>
            </div>
          </div>
        </div>

        {/* USERS */}
        <div className="bg-white p-6 rounded shadow">
          <div className="flex items-center gap-4">
            <FiUsers size={26} />
            <div>
              <p className="text-sm text-gray-500">Users</p>
              <h2 className="text-2xl font-bold">24</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
