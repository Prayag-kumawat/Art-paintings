import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import paintings from "../../data/data.json";

const featuredImages = paintings.slice(0, 5);

const categories = [
  "All",
  "Texture Art",
  "Abstract",
  "Modern",
  "Landscape",
  "Portrait",
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const categoryRef = useRef(null);

  // Auto slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredImages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const filteredPaintings =
    activeCategory === "All"
      ? paintings
      : paintings.filter((p) => p.category === activeCategory);

  const scrollToCategories = () => {
    categoryRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-[#f8f6f3] text-[#1a1a1a]">
      {/* ================= HERO SLIDER ================= */}
      <section className="relative h-[85vh] overflow-hidden">
        {featuredImages.map((img, index) => (
          <div
            key={img.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img.images.cover}
              alt={img.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}

        {/* HERO TEXT */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white bg-black/10 bg-blur-md">
          <h1 className="text-3xl md:text-5xl font-serif font-semibold ">
            Original Handcrafted Paintings
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-lg text-gray-200">
            Discover unique texture and fine art paintings made with passion.
            Each artwork is a one-of-a-kind original.
          </p>
        </div>

        {/* LEFT / RIGHT BUTTONS */}
        <button
          onClick={() =>
            setCurrent((prev) =>
              prev === 0 ? featuredImages.length - 1 : prev - 1
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black p-2 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={() =>
            setCurrent((prev) => (prev + 1) % featuredImages.length)
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black p-2 rounded-full"
        >
          ›
        </button>

        {/* DOTS */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {featuredImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                index === current ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* BOUNCING ARROW */}
        <button
          onClick={scrollToCategories}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce"
        >
          <FiChevronDown size={34} />
        </button>
      </section>

      {/* ================= CATEGORY FILTER ================= */}
      <section ref={categoryRef} className="max-w-7xl mx-auto px-4 pt-16">
        <h2 className="text-2xl md:text-3xl font-serif text-center mb-8">
          Explore by Category
        </h2>

        <div className="flex justify-center gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm transition ${
                activeCategory === cat
                  ? "bg-black text-white"
                  : "bg-white shadow"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ================= PAINTINGS GRID ================= */}
      <section className="max-w-7xl mx-auto px-4 mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredPaintings.slice(0, 6).map((art) => (
          <div
            key={art.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={art.images.cover}
              alt={art.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-serif text-lg">{art.title}</h3>
              <p className="text-sm text-gray-600">{art.category}</p>
              <p className="mt-2 font-semibold">₹{art.price}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ================= FEATURE SECTIONS ================= */}
      <section className="max-w-7xl mx-auto px-4 mt-24 space-y-24">
        {[
          {
            title: "Texture Art Paintings",
            desc: "Bold textures and rich depth using palette knives and layered mediums.",
          },
          {
            title: "Abstract Expression",
            desc: "Emotion-driven abstract artworks that speak without words.",
          },
          {
            title: "Modern Minimal Art",
            desc: "Clean compositions with strong contemporary aesthetics.",
          },
          {
            title: "Nature & Landscapes",
            desc: "Inspired by earth, skies, and organic movement.",
          },
          {
            title: "Portrait Collection",
            desc: "Human expressions captured with soul and detail.",
          },
        ].map((section, i) => (
          <div
            key={i}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
          >
            <div>
              <h3 className="text-2xl font-serif mb-3">{section.title}</h3>
              <p className="text-gray-600 text-sm max-w-md">{section.desc}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {paintings.slice(i, i + 2).map((art) => (
                <img
                  key={art.id}
                  src={art.images.cover}
                  alt={art.title}
                  className="h-40 w-full object-cover rounded-lg"
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      <div className="h-24" />
    </div>
  );
};

export default Home;
