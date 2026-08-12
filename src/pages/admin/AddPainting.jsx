import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { FiArrowLeft, FiImage, FiUpload, FiCheckCircle, FiInfo, FiBox, FiPackage } from "react-icons/fi";

const AddPainting = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    story: "",
    price: "",
    discountPrice: "",
    category: "",
    medium: "",
    surface: "",
    orientation: "",
    texture: false,
    style: "",
    tags: "",
    width: "",
    height: "",
    unit: "inches",
    stock: 1,
    isFeatured: false,
    isAvailable: true,
    isSold: false,
    certificateOfAuthenticity: false,
    yearCreated: new Date().getFullYear(),
    readyToShip: true,
    deliveryTime: "7-10 days",
    framed: false,
    metaTitle: "",
    metaDescription: "",
  });

  const [cover, setCover] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [coverPreview, setCoverPreview] = useState(null);
  const [galleryPreview, setGalleryPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();

    // Basic & Content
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
      await api.post("/paintings", data, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => setProgress(Math.round((e.loaded * 100) / e.total)),
      });
      navigate("/admin/paintings");
    } catch (error) {
      console.error(error);
      alert("Error adding painting");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <FiArrowLeft size={24} />
        </button>
        <div>
           <h1 className="text-3xl font-serif font-bold">Add New <span className="text-primary">Artwork</span></h1>
           <p className="text-xs text-gray-500">Curate your next masterpiece for the world to see.</p>
        </div>
      </div>

      <form onSubmit={submit} className="grid lg:grid-cols-12 gap-8 pb-20">
        <div className="lg:col-span-8 space-y-8">
           {/* Section 1: Basic Information */}
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiInfo className="text-primary" /> Basic Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Artwork Title</label>
                    <input type="text" name="title" required onChange={handleChange} placeholder="e.g. Midnight Whispers" className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Category</label>
                    <select name="category" required onChange={handleChange} className="input-glass">
                       <option value="">Select Category</option>
                       <option value="Abstract">Abstract</option>
                       <option value="Landscape">Landscape</option>
                       <option value="Portrait">Portrait</option>
                       <option value="Texture Art">Texture Art</option>
                       <option value="Modern">Modern</option>
                    </select>
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Description</label>
                 <textarea name="description" required onChange={handleChange} placeholder="Deep dive into the visual aesthetics..." className="input-glass h-32"></textarea>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">The Story (Behind the Art)</label>
                 <textarea name="story" onChange={handleChange} placeholder="What inspired this creation?" className="input-glass h-24"></textarea>
              </div>
           </div>

           {/* Section 2: Specs & Material */}
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiBox className="text-secondary" /> Specs & Materials
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Medium</label>
                    <input type="text" name="medium" onChange={handleChange} placeholder="e.g. Oil on Canvas" className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Surface</label>
                    <input type="text" name="surface" onChange={handleChange} placeholder="e.g. Stretched Canvas" className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Year Created</label>
                    <input type="number" name="yearCreated" value={form.yearCreated} onChange={handleChange} className="input-glass" />
                 </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Width</label>
                    <input type="number" name="width" onChange={handleChange} className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Height</label>
                    <input type="number" name="height" onChange={handleChange} className="input-glass" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Unit</label>
                    <select name="unit" onChange={handleChange} className="input-glass">
                       <option value="inches">Inches</option>
                       <option value="cm">CM</option>
                    </select>
                 </div>
              </div>
           </div>

           {/* Section 3: Imagery */}
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiImage className="text-accent" /> Visuals & Media
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-widest">Cover Image</label>
                    <label className="relative flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 rounded-3xl hover:border-primary/50 transition-colors cursor-pointer group overflow-hidden">
                       <input type="file" required accept="image/*" onChange={(e) => {
                          setCover(e.target.files[0]);
                          setCoverPreview(URL.createObjectURL(e.target.files[0]));
                       }} className="hidden" />
                       {coverPreview ? (
                          <img src={coverPreview} className="absolute inset-0 w-full h-full object-cover" alt="Preview" />
                       ) : (
                          <div className="text-center space-y-2">
                             <FiUpload size={32} className="mx-auto text-gray-600 group-hover:text-primary transition-colors" />
                             <p className="text-xs text-gray-500">Pick Cover Artwork</p>
                          </div>
                       )}
                    </label>
                 </div>
                 <div className="space-y-4">
                    <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-widest">Gallery Shots</label>
                    <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 rounded-3xl hover:border-accent/50 transition-colors cursor-pointer group">
                       <input type="file" multiple accept="image/*" onChange={(e) => {
                          const files = Array.from(e.target.files);
                          setGallery(prev => [...prev, ...files]);
                          setGalleryPreview(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
                       }} className="hidden" />
                       <div className="text-center space-y-2">
                          <FiImage size={32} className="mx-auto text-gray-600 group-hover:text-accent transition-colors" />
                          <p className="text-xs text-gray-500">Multiple Close-ups</p>
                       </div>
                    </label>
                 </div>
              </div>
              {galleryPreview.length > 0 && (
                <div className="grid grid-cols-4 gap-4 pt-4">
                   {galleryPreview.map((src, i) => (
                      <img key={i} src={src} className="h-20 w-full object-cover rounded-xl glass border border-white/10" alt="" />
                   ))}
                </div>
              )}
           </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="glass p-8 rounded-[2.5rem] border-white/5 space-y-8 sticky top-28">
              <h3 className="text-xl font-serif font-bold">Offer <span className="text-primary">Settings</span></h3>
              
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Listing Price (INR)</label>
                    <input type="number" name="price" required onChange={handleChange} placeholder="0.00" className="input-glass text-xl font-bold" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Discounted Price (Optional)</label>
                    <input type="number" name="discountPrice" onChange={handleChange} placeholder="0.00" className="input-glass" />
                 </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                 <label className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Mark as Featured</span>
                    <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="w-5 h-5 accent-primary" />
                 </label>
                 <label className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Certified Authentic</span>
                    <input type="checkbox" name="certificateOfAuthenticity" checked={form.certificateOfAuthenticity} onChange={handleChange} className="w-5 h-5 accent-primary" />
                 </label>
                 <label className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Framed Included</span>
                    <input type="checkbox" name="framed" checked={form.framed} onChange={handleChange} className="w-5 h-5 accent-primary" />
                 </label>
              </div>

              <div className="space-y-4">
                 {progress > 0 && (
                   <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-primary transition-all duration-300" style={{width: `${progress}%`}}></div>
                   </div>
                 )}
                 <button 
                   disabled={loading}
                   className="btn-premium w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold"
                 >
                   {loading ? "Archiving..." : <><FiPackage /> Launch Artwork</>}
                 </button>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AddPainting;
