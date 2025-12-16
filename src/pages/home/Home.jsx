import paintings from "../data/data.json";

const Home = () => {
  return (
    <div className="bg-[#f8f6f3] text-[#1a1a1a] px-4">
      {/* HERO */}
      <section className="text-center pt-14">
        <h1 className="text-3xl md:text-5xl font-serif font-semibold leading-tight">
          Discover Original Hand-Painted Art
        </h1>
        <p className="mt-4 text-sm md:text-lg text-gray-600 max-w-xl mx-auto">
          Unique paintings created with passion — each artwork tells a story and
          exists as a single original piece.
        </p>
      </section>

      {/* FILTER */}
      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        {["All", "Abstract", "Portrait"].map((item) => (
          <button
            key={item}
            className="px-5 py-2 text-sm bg-white rounded-full shadow"
          >
            {item}
          </button>
        ))}
      </div>

      {/* FEATURED GALLERY */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
        {paintings.slice(0, 4).map((art) => (
          <img
            key={art.id}
            src={art.image}
            alt={art.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        ))}
      </section>

      {/* ARTIST + ABOUT */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Artist */}
        <div>
          <h2 className="text-2xl font-serif mb-4">Artist</h2>
          <img
            src="/images/artist.jpg"
            alt="artist"
            className="w-40 h-40 rounded-xl object-cover"
          />
          <h3 className="mt-4 text-lg font-semibold">Eleanor Perkins</h3>
          <p className="text-sm text-gray-600 mt-2">
            A contemporary painter inspired by emotions, nature, and human
            expressions. Every artwork is carefully handcrafted.
          </p>
        </div>

        {/* About + Contact */}
        <div>
          <h2 className="text-2xl font-serif mb-3">About</h2>
          <p className="text-sm text-gray-600 mb-6">
            This platform showcases original paintings created directly by the
            artist. No prints. No copies. Only authentic art for collectors and
            art lovers.
          </p>

          <h2 className="text-2xl font-serif mb-3">Contact</h2>
          <form className="flex flex-col gap-3">
            <input className="border px-4 py-2 rounded" placeholder="Name" />
            <input className="border px-4 py-2 rounded" placeholder="Email" />
            <textarea
              className="border px-4 py-2 rounded"
              placeholder="Message"
            />
            <button className="bg-black text-white py-2 rounded mt-2">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <div className="h-16"></div>
    </div>
  );
};

export default Home;
