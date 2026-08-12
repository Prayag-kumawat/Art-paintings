import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiShoppingCart, FiChevronRight, FiShield, FiTruck, FiInfo } from "react-icons/fi";
import api from "../../services/api";
import { useCart } from "../../context/CartContext";

const PaintingDetails = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [painting, setPainting] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPainting = async () => {
      try {
        const res = await api.get(`/paintings/slug/${slug}`);
        setPainting(res.data);
        const cover = res.data.images.find((i) => i.isCover);
        setActiveImage(cover?.url || res.data.images[0]?.url);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPainting();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-serif">Unveiling Masterpiece...</p>
      </div>
    );
  }

  if (!painting) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-serif font-bold mb-4">Artwork Not Found</h1>
        <p className="text-gray-500 mb-8">The masterpiece you're looking for might have been moved or sold.</p>
        <Link to="/gallery" className="btn-premium">Back to Gallery</Link>
      </div>
    );
  }

  const isSold = painting.isSold || painting.stock === 0;
  const hasDiscount = painting.discountPrice && painting.discountPrice < painting.price;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-10">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <FiChevronRight />
        <Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
        <FiChevronRight />
        <span className="text-white truncate max-w-[200px]">{painting.title}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Gallery Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden glass p-4 group">
            <img
              src={activeImage}
              alt={painting.title}
              className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
            />
            {isSold && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <span className="text-3xl font-serif font-bold border-2 border-red-500 text-red-500 px-8 py-2 transform -rotate-12 uppercase">Sold Out</span>
              </div>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {painting.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img.url)}
                className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden glass p-1 transition-all ${
                  activeImage === img.url ? "border-primary scale-105" : "border-white/10"
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover rounded-lg" />
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-primary font-bold tracking-widest uppercase text-xs mb-2">{painting.category}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-4">{painting.title}</h1>
            <div className="flex items-center gap-6">
               {hasDiscount ? (
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold font-serif text-primary">₹{painting.discountPrice.toLocaleString()}</span>
                    <span className="text-xl line-through text-gray-500">₹{painting.price.toLocaleString()}</span>
                  </div>
               ) : (
                  <span className="text-3xl font-bold font-serif">₹{painting.price.toLocaleString()}</span>
               )}
               {painting.isFeatured && (
                 <span className="glass px-3 py-1 text-[10px] uppercase tracking-tighter border-primary/20 text-primary">Limited Edition</span>
               )}
            </div>
          </div>

          <div className="p-6 glass rounded-2xl border-white/5">
             <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                <FiInfo className="text-primary" /> Artist's Description
             </h3>
             <p className="text-gray-400 leading-relaxed italic border-l-2 border-primary/30 pl-4">
               "{painting.description}"
             </p>
             {painting.story && (
               <div className="mt-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">The Story</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{painting.story}</p>
               </div>
             )}
          </div>

          {/* Specifications Table */}
          <div className="grid grid-cols-2 gap-4">
             <div className="glass p-4 rounded-xl flex flex-col gap-1 border-white/5">
                <span className="text-xs text-gray-500 uppercase">Medium</span>
                <span className="font-semibold">{painting.medium || "Oil on Canvas"}</span>
             </div>
             <div className="glass p-4 rounded-xl flex flex-col gap-1 border-white/5">
                <span className="text-xs text-gray-500 uppercase">Size</span>
                <span className="font-semibold">{painting.size?.width}x{painting.size?.height} {painting.size?.unit}</span>
             </div>
             <div className="glass p-4 rounded-xl flex flex-col gap-1 border-white/5">
                <span className="text-xs text-gray-500 uppercase">Framed</span>
                <span className="font-semibold">{painting.shipping?.framed ? "Yes" : "No"}</span>
             </div>
             <div className="glass p-4 rounded-xl flex flex-col gap-1 border-white/5">
                <span className="text-xs text-gray-500 uppercase">Authenticity</span>
                <span className="font-semibold">Certificate incl.</span>
             </div>
          </div>

          {/* Checkout Extras */}
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-sm text-gray-400">
                <FiTruck className="text-primary" />
                <span>Express Worldwide Shipping ({painting.shipping?.deliveryTime || "7-10 days"})</span>
             </div>
             <div className="flex items-center gap-3 text-sm text-gray-400">
                <FiShield className="text-primary" />
                <span>Museum Quality Packaging & 100% Secure Payment</span>
             </div>
          </div>

          {/* Action Button */}
          <div className="pt-6">
            <button
              onClick={() => addToCart(painting)}
              disabled={isSold}
              className={`w-full py-5 rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-3 ${
                isSold
                  ? "bg-white/5 text-gray-500 cursor-not-allowed border border-white/10"
                  : "btn-premium group"
              }`}
            >
              <FiShoppingCart className={!isSold ? "group-hover:scale-110 transition-transform" : ""} />
              {isSold ? "Piece Already Sold" : "Acquire This Masterpiece"}
            </button>
          </div>
        </div>
      </div>
      
      {/* Visual Separator */}
      <div className="h-24" />
    </div>
  );
};

export default PaintingDetails;
