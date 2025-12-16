import { useState } from "react";
import api from "../../services/api";

const AddPainting = () => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    size: "",
    medium: "",
    description: "",
    image: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/paintings", form);
    alert("Painting added");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-serif mb-6">Add New Painting</h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="input"
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input"
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input className="input" placeholder="Category" />
        <input className="input" placeholder="Size" />
        <input className="input" placeholder="Medium" />

        <textarea className="input" placeholder="Description" />

        <input className="input" placeholder="Image URL (Cloudinary)" />

        <button className="btn-primary">Upload Painting</button>
      </form>
    </div>
  );
};

export default AddPainting;
