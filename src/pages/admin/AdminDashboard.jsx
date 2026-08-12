import { FiImage, FiShoppingBag, FiUsers, FiDollarSign, FiActivity, FiArrowRight } from "react-icons/fi";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const StatCard = ({ icon, label, value, color, trend }) => (
  <div className="glass-card p-6 rounded-[2rem] border-white/5 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}/10 rounded-full blur-3xl group-hover:bg-${color}/20 transition-colors`}></div>
    <div className="flex items-center gap-5">
      <div className={`p-4 bg-${color}/10 rounded-2xl text-2xl text-${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</p>
        <h2 className="text-3xl font-serif font-bold">{value}</h2>
        {trend && (
           <p className="text-[10px] text-green-500 mt-1 flex items-center gap-1">
              <FiActivity /> {trend} increase
           </p>
        )}
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="h-96 flex flex-col items-center justify-center space-y-4">
       <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
       <p className="text-gray-500 font-serif">Synthesizing Analytics...</p>
    </div>
  );

  return (
    <div className="animate-fade-in space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div>
            <h1 className="text-4xl font-serif font-bold">Command <span className="text-primary">Center</span></h1>
            <p className="text-gray-500">Welcome back, Administrator. Here's your gallery's pulse.</p>
         </div>
         <div className="flex gap-3">
            <Link to="/admin/paintings/add" className="btn-premium py-2 px-6 text-sm">Add New Artwork</Link>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<FiDollarSign />}
          label="Total Revenue"
          value={`₹${stats?.revenue?.toLocaleString() || 0}`}
          color="green-500"
          trend="12%"
        />
        <StatCard
          icon={<FiShoppingBag />}
          label="Total Orders"
          value={stats?.orders || 0}
          color="primary"
          trend="8%"
        />
        <StatCard
          icon={<FiImage />}
          label="Store Artworks"
          value={stats?.paintings || 0}
          color="secondary"
        />
        <StatCard 
          icon={<FiUsers />} 
          label="Registered Users" 
          value={stats?.users || 0} 
          color="accent"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
         {/* Recent Activity Mock / Quick Links */}
         <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-3">
               Recent Artworks <FiArrowRight className="text-primary" />
            </h3>
            <div className="space-y-4">
               <p className="text-gray-500 text-sm italic">Access your latest collection pieces to manage availability and pricing.</p>
               <Link to="/admin/paintings" className="btn-outline w-full block text-center py-3">Manage Full Gallery</Link>
            </div>
         </div>

         <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-3">
               Order Status <FiArrowRight className="text-secondary" />
            </h3>
            <div className="space-y-4">
               <p className="text-gray-500 text-sm italic">Track pending shipments and verify transactions across your global audience.</p>
               <Link to="/admin/orders" className="btn-outline w-full block text-center py-3">Review All Orders</Link>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
