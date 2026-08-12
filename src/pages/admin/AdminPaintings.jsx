import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiExternalLink, FiPlus, FiStar, FiEye } from "react-icons/fi";
import { useEffect, useState } from "react";
import api from "../../services/api";

const AdminPaintings = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/paintings")
      .then((res) => setPaintings(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this painting permanently from the gallery?")) return;

    try {
      await api.delete(`/paintings/${id}`);
      setPaintings((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert("Error deleting painting");
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-serif">Loading Collection...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Painting <span className="text-primary">Inventory</span></h1>
          <p className="text-sm text-gray-500 mt-1">Manage your storefront artworks, pricing, and availability.</p>
        </div>

        <Link
          to="/admin/paintings/add"
          className="btn-premium flex items-center gap-2 group py-2"
        >
          <FiPlus className="group-hover:rotate-90 transition-transform" /> Add New Piece
        </Link>
      </div>

      {/* TABLE */}
      <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-widest">
                <th className="p-6 font-bold">Artwork</th>
                <th className="p-6 font-bold">Category</th>
                <th className="p-6 font-bold">Pricing</th>
                <th className="p-6 font-bold">Status</th>
                <th className="p-6 font-bold text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {paintings.map((p) => (
                <tr key={p._id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden glass p-0.5 flex-shrink-0">
                         <img 
                            src={p.images?.find(img => img.isCover)?.url || p.images[0]?.url} 
                            alt="" 
                            className="w-full h-full object-cover rounded-md"
                         />
                      </div>
                      <div>
                        <p className="font-bold text-white group-hover:text-primary transition-colors">{p.title}</p>
                        <p className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase">{p.slug}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-6 text-sm">
                    <span className="glass px-3 py-1 rounded-full border-white/10 text-xs">{p.category || "General"}</span>
                  </td>

                  <td className="p-6 text-sm">
                    <p className="font-bold text-lg">₹{p.price.toLocaleString()}</p>
                    {p.discountPrice && <p className="text-[10px] text-gray-500 line-through">₹{p.discountPrice.toLocaleString()}</p>}
                  </td>

                  <td className="p-6">
                    <div className="flex flex-col gap-1">
                       {p.isSold ? (
                         <span className="text-[10px] font-bold uppercase tracking-tighter text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20 w-fit">Sold</span>
                       ) : p.isAvailable ? (
                         <span className="text-[10px] font-bold uppercase tracking-tighter text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20 w-fit">In Stock</span>
                       ) : (
                         <span className="text-[10px] font-bold uppercase tracking-tighter text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/20 w-fit">Draft</span>
                       )}
                       {p.isFeatured && (
                         <span className="flex items-center gap-1 text-[9px] text-primary mt-1">
                            <FiStar size={10} className="fill-primary" /> Featured Piece
                         </span>
                       )}
                    </div>
                  </td>

                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/paintings/${p.slug}`}
                        target="_blank"
                        className="p-2 glass border-white/10 hover:border-primary/50 text-gray-400 hover:text-primary transition-all rounded-xl"
                        title="View Public"
                      >
                        <FiEye size={18} />
                      </Link>
                      <Link
                        to={`/admin/paintings/edit/${p._id}`}
                        className="p-2 glass border-white/10 hover:border-blue-500/50 text-gray-400 hover:text-blue-400 transition-all rounded-xl"
                        title="Edit Piece"
                      >
                        <FiEdit size={18} />
                      </Link>
                      <button
                        onClick={() => remove(p._id)}
                        className="p-2 glass border-white/10 hover:border-red-500/50 text-gray-400 hover:text-red-400 transition-all rounded-xl"
                        title="Delete Piece"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {paintings.length === 0 && (
            <div className="p-20 text-center space-y-4">
               <FiImage className="mx-auto text-4xl text-gray-700" />
               <p className="text-gray-500 italic">No masterpieces found in your vault.</p>
               <Link to="/admin/paintings/add" className="text-primary hover:underline font-bold">Add your first artwork</Link>
            </div>
          )}
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
};

export default AdminPaintings;
