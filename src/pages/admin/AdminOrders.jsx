import { useEffect, useState } from "react";
import api from "../../services/api";
import { FiShoppingBag, FiUser, FiClock, FiCheckCircle, FiTruck, FiAlertCircle, FiEye } from "react-icons/fi";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, orderStatus: status } : o));
    } catch (err) {
      alert("Error updating status");
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Paid": return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      case "Shipped": return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "Delivered": return "text-green-400 bg-green-400/10 border-green-400/20";
      case "Cancelled": return "text-red-400 bg-red-400/10 border-red-400/20";
      default: return "text-gray-400 bg-white/5 border-white/10";
    }
  };

  if (loading) return (
     <div className="h-96 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-serif">Accessing Order Ledgers...</p>
     </div>
  );

  return (
    <div className="animate-fade-in space-y-8">
      <div>
         <h1 className="text-3xl font-serif font-bold">Manage <span className="text-primary">Orders</span></h1>
         <p className="text-sm text-gray-500 mt-1">Track transactions, shipping status, and customer fulfillment.</p>
      </div>

      <div className="glass rounded-[2.5rem] border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                <th className="p-6">Order Details</th>
                <th className="p-6">Customer</th>
                <th className="p-6">Revenue</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {orders.map((o) => (
                <tr key={o._id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex flex-col gap-1">
                       <span className="font-mono text-[10px] text-primary">#{o._id.slice(-8).toUpperCase()}</span>
                       <span className="text-xs text-gray-500 flex items-center gap-1">
                          <FiClock size={10} /> {new Date(o.createdAt).toLocaleDateString()}
                       </span>
                    </div>
                  </td>

                  <td className="p-6">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <FiUser size={14} />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-white">{o.user?.name || "Guest"}</p>
                          <p className="text-[10px] text-gray-500">{o.user?.email}</p>
                       </div>
                    </div>
                  </td>

                  <td className="p-6">
                    <p className="text-lg font-bold font-serif">₹{o.totalPrice.toLocaleString()}</p>
                    <p className={`text-[9px] uppercase font-bold ${o.isPaid ? 'text-green-500' : 'text-red-500'}`}>
                       {o.isPaid ? "Payment Verified" : "Pending Payment"}
                    </p>
                  </td>

                  <td className="p-6">
                    <span className={`text-[10px] font-bold uppercase tracking-tighter px-3 py-1 rounded-full border ${getStatusStyle(o.orderStatus)}`}>
                       {o.orderStatus}
                    </span>
                  </td>

                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <select 
                         value={o.orderStatus} 
                         onChange={(e) => updateStatus(o._id, e.target.value)}
                         className="bg-black/40 border border-white/10 rounded-lg text-[10px] px-2 py-1 outline-none focus:border-primary/50 transition-colors"
                       >
                          <option value="Paid">Processed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                       </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {orders.length === 0 && (
            <div className="p-20 text-center space-y-4">
               <FiShoppingBag className="mx-auto text-4xl text-gray-700" />
               <p className="text-gray-500 italic">Financial logs are currently empty.</p>
            </div>
          )}
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
};

export default AdminOrders;
