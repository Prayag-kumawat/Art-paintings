import { useEffect, useState } from "react";
import { FiChevronRight, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { useCart } from "../../context/CartContext";

const Home = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchPaintings = async () => {
      try {
        const res = await api.get("/paintings");
        setPaintings(res.data);
      } catch (error) {
        console.error("Error fetching paintings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPaintings();
  }, []);

  const featuredPaintings = paintings.filter(p => p.isFeatured).slice(0, 3);
  const recentPaintings = paintings.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
          <div className="space-y-8 animate-fade-in text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Art that <span className="text-gradient">Inspires</span> <br /> 
              your Soul
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
              Discover a curated collection of original handcrafted paintings. Each piece tells a story of passion, texture, and emotion.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link to="/gallery" className="btn-premium flex items-center gap-2 group">
                Explore Gallery <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
            
            <div className="flex items-center gap-8 pt-8 justify-center md:justify-start">
              <div>
                <h4 className="text-3xl font-bold font-serif">500+</h4>
                <p className="text-gray-500 text-sm">Sold Artworks</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div>
                <h4 className="text-3xl font-bold font-serif">50+</h4>
                <p className="text-gray-500 text-sm">Global Artists</p>
              </div>
            </div>
          </div>

          <div className="relative animate-float hidden md:block">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden glass p-4 transform rotate-3 hover:rotate-0 transition-transform duration-700">
               {featuredPaintings.length > 0 ? (
                 <img 
                    src={featuredPaintings[0]?.images?.find(img => img.isCover)?.url || featuredPaintings[0]?.images[0]?.url} 
                    alt="Featured Art" 
                    className="w-full h-full object-cover rounded-2xl"
                 />
               ) : (
                 <div className="w-full h-full bg-white/5 flex items-center justify-center">
                    <span className="text-gray-500">Masterpiece in waiting...</span>
                 </div>
               )}
               <div className="absolute bottom-10 left-10 p-6 glass rounded-2xl w-[70%] border-primary/20">
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Featured Artist</p>
                  <h3 className="text-xl font-serif font-bold">{featuredPaintings[0]?.title || "Ethereal Gaze"}</h3>
               </div>
            </div>
            {/* Small card float */}
            <div className="absolute -bottom-10 -left-10 p-4 glass rounded-2xl border-accent/20 animate-float" style={{animationDelay: '1s'}}>
               <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                     <FiShoppingBag className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Highly Demanded</p>
                    <p className="font-bold">Original Texture Art</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-card-bg/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-4">Latest <span className="text-primary">Masterpieces</span></h2>
              <p className="text-gray-400">Handpicked artworks curated just for you.</p>
            </div>
            <Link to="/gallery" className="text-primary flex items-center gap-2 hover:underline">
              View All <FiChevronRight />
            </Link>
          </div>

          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
               {[1,2,3,4].map(i => <div key={i} className="h-96 glass animate-pulse rounded-2xl"></div>)}
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {recentPaintings.map((art) => (
                <div key={art._id} className="glass-card group rounded-2xl overflow-hidden p-3 h-full flex flex-col">
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
                    <img
                      src={art.images?.find(img => img.isCover)?.url || art.images[0]?.url}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 glass p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiShoppingBag className="text-primary" />
                    </div>
                  </div>
                  <div className="px-2 pb-2 flex-1 flex flex-col">
                    <p className="text-xs text-primary font-bold tracking-widest uppercase mb-1">{art.category}</p>
                    <Link to={`/paintings/${art.slug}`} className="text-lg font-serif font-bold hover:text-primary transition-colors line-clamp-1">{art.title}</Link>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                      <p className="text-xl font-bold font-serif">₹{art.price.toLocaleString()}</p>
                      <button 
                        onClick={() => addToCart(art)}
                        className="text-sm font-bold text-white/50 hover:text-primary transition-colors"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Section / Banner */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 glass rounded-[3rem] p-12 md:p-24 text-center space-y-8 relative z-10 border-white/5">
          <h2 className="text-4xl md:text-6xl font-serif font-bold">Bringing <span className="text-gradient">Vibrancy</span> to your Walls</h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            We believe that art is the soul of a home. Our artists use premium techniques and materials to ensure every piece resonates with quality and longevity.
          </p>
          <div className="pt-6">
             <Link to="/about" className="btn-premium px-12">Learn More About Us</Link>
          </div>
        </div>
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 rounded-full blur-[150px] -z-10"></div>
      </section>
      
      <div className="h-20" />
    </div>
  );
};

export default Home;
