import { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import api from "../../services/api";

const AdminPaintings = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPaintings();
  }, []);

  const fetchPaintings = async () => {
    try {
      const res = await api.get("/paintings");
      setPaintings(res.data);
    } catch (error) {
      console.error("Failed to load paintings");
    } finally {
      setLoading(false);
    }
  };

  const deletePainting = async (id) => {
    const confirm = window.confirm("Delete this painting?");
    if (!confirm) return;

    try {
      await api.delete(`/paintings/${id}`);
      setPaintings(paintings.filter((p) => p._id !== id));
    } catch (error) {
      alert("Failed to delete painting");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-serif">Manage Paintings</h1>
        <button className="bg-black text-white px-4 py-2 rounded">
          + Add Painting
        </button>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Title</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paintings.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-3">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-14 h-14 object-cover rounded"
                  />
                </td>
                <td className="p-3">{p.title}</td>
                <td className="p-3">₹{p.price}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">
                  {p.isSold ? (
                    <span className="text-red-500">Sold</span>
                  ) : (
                    <span className="text-green-600">Available</span>
                  )}
                </td>
                <td className="p-3 flex gap-4">
                  <button className="text-blue-600">
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => deletePainting(p._id)}
                    className="text-red-600"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}

            {paintings.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No paintings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPaintings;
