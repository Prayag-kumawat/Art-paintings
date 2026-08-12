import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import { FiArrowLeft, FiImage, FiUpload, FiCheckCircle, FiInfo, FiBox, FiPackage, FiSave } from "react-icons/fi";

const AdminEditPainting = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [cover, setCover] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [coverPreview, setCoverPreview] = useState(null);
  const [galleryPreview, setGalleryPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    api.get(`/paintings/${id}`).then((res) => {
      const p = res.data;
      setForm({
        title: p.title || "",
        description: p.description || "",
        story: p.story || "",
        price: p.price || "",
        discountPrice: p.discountPrice || "",
        category: p.category || "",
        medium: p.medium || "",
        surface: p.surface || "",
        orientation: p.orientation || "",
        texture: p.texture || false,
        style: p.style?.join(", ") || "",
        tags: p.tags?.join(", ") || "",
        width: p.size?.width || "",
        height: p.size?.height || "",
        unit: p.size?.unit || "inches",
        stock: p.stock ?? 1,
        isFeatured: p.isFeatured ?? false,
        isAvailable: p.isAvailable ?? true,
        isSold: p.isSold ?? false,
        certificateOfAuthenticity: p.certificateOfAuthenticity ?? false,
        yearCreated: p.yearCreated || "",
        readyToShip: p.shipping?.readyToShip ?? true,
        deliveryTime: p.shipping?.deliveryTime || "",
        framed: p.shipping?.framed ?? false,
        metaTitle: p.seo?.metaTitle || "",
        metaDescription: p.seo?.metaDescription || "",
      });

      const coverImg = p.images.find((i) => i.isCover);
      const galleryImgs = p.images.filter((i) => !i.isCover);
      setCoverPreview(coverImg?.url || null);
      setGalleryPreview(galleryImgs.map((i) => i.url));
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(form).forEach(key => {
       if (['style', 'tags'].includes(key)) {
         data.append(key, JSON.stringify(form[key].split(",").map(s => s.trim()).filter(Boolean)));
       } else if (['width', 'height', 'unit'].includes(key)) {
         data.append(`size[${key}]`, form[key]);
       } else if (['readyToShip', 'deliveryTime', 'framed'].includes(key)) {
         data.append(`shipping[${key}]`, form[key]);
       } else if (['metaTitle', 'metaDescription'].includes(key)) {
         data.append(`seo[${key}]`, form[key]);
       } else {
         data.append(key, form[key]);
       }
    });

    if (cover) data.append("coverImage", cover);
    gallery.forEach((img) => data.append("galleryImages", img));

    try {
      await api.put(`/paintings/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => setProgress(Math.round((e.loaded * 100) / e.total)),
      });
      navigate("/admin/paintings");
    } catch (error) {
       console.error(error);
       alert("Error updating painting");
    } finally {
       setLoading(false);
    }
  };

  if (!form) return (
     <div className="h-96 flex flex-col items-center justify-center space-y-4 font-serif">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500">Retrieving Masterpiece Data...</p>
     </div>
  );

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <FiArrowLeft size={24} />
        </button>
        <div>
           <h1 className="text-3xl font-serif font-bold">Edit <span className="text-primary">Artwork</span></h1>
           <p className="text-xs text-gray-500">Modify the details of your listed piece.</p>
        </div>
      </div>

      <form onSubmit={submit} className="grid lg:grid-cols-12 gap-8 pb-20">
        <div className="lg:col-span-8 space-y-8">
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiInfo className="text-primary" /> Core Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Title</label>
                    <input type="text" name="title" value={form.title} required onChange={handleChange} className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Category</label>
                    <input type="text" name="category" value={form.category} onChange={handleChange} className="input-glass" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Description</label>
                 <textarea name="description" value={form.description} required onChange={handleChange} className="input-glass h-32"></textarea>
              </div>
           </div>

           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiBox className="text-secondary" /> Specs & Dimensions
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Medium</label>
                    <input type="text" name="medium" value={form.medium} onChange={handleChange} className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Surface</label>
                    <input type="text" name="surface" value={form.surface} onChange={handleChange} className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Year</label>
                    <input type="number" name="yearCreated" value={form.yearCreated} onChange={handleChange} className="input-glass" />
                 </div>
              </div>
           </div>

           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiImage className="text-accent" /> Media Library
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-widest">Update Cover</label>
                    <label className="relative flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 rounded-3xl hover:border-primary/50 transition-colors cursor-pointer group overflow-hidden">
                       <input type="file" accept="image/*" onChange={(e) => {
                          setCover(e.target.files[0]);
                          setCoverPreview(URL.createObjectURL(e.target.files[0]));
                       }} className="hidden" />
                       {coverPreview ? (
                          <img src={coverPreview} className="absolute inset-0 w-full h-full object-cover" alt="Preview" />
                       ) : <FiUpload size={32} /> }
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <p className="text-xs font-bold">Replace Cover</p>
                       </div>
                    </label>
                 </div>
                 <div className="space-y-4">
                    <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-widest">Add Gallery Images</label>
                    <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 rounded-3xl hover:border-accent/50 transition-colors cursor-pointer group">
                       <input type="file" multiple accept="image/*" onChange={(e) => {
                          const files = Array.from(e.target.files);
                          setGallery(prev => [...prev, ...files]);
                          setGalleryPreview(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
                       }} className="hidden" />
                       <FiImage size={32} />
                       <p className="text-xs mt-2">Add more shots</p>
                    </label>
                 </div>
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-8 sticky top-28">
              <h3 className="text-xl font-serif font-bold">Piece <span className="text-primary">Status</span></h3>
              
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Price (INR)</label>
                    <input type="number" name="price" value={form.price} onChange={handleChange} className="input-glass text-xl font-bold" />
                 </div>
                 <div className="space-y-4 pt-4 border-t border-white/5">
                    <label className="flex items-center justify-between group cursor-pointer">
                        <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Is Featured</span>
                        <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="w-5 h-5 accent-primary" />
                    </label>
                    <label className="flex items-center justify-between group cursor-pointer">
                        <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Original Sold</span>
                        <input type="checkbox" name="isSold" checked={form.isSold} onChange={handleChange} className="w-5 h-5 accent-red-500" />
                    </label>
                 </div>
              </div>

              <div className="space-y-4 pt-6">
                 {progress > 0 && <div className="h-1 bg-primary" style={{width: `${progress}%`}}></div>}
                 <button 
                   disabled={loading}
                   className="btn-premium w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold"
                 >
                   {loading ? "Saving..." : <><FiSave /> Update Piece</>}
                 </button>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AdminEditPainting;
