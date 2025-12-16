import paintings from "../../data/data.json";

const Gallery = () => {
  return (
    <div className="px-4 py-10 bg-[#f8f6f3]">
      <h1 className="text-3xl font-serif text-center mb-8">Art Gallery</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {paintings.map((art) => (
          <div key={art.id} className="bg-white rounded shadow">
            <img
              src={art.images.cover}
              alt={art.title}
              className="h-56 w-full object-cover rounded-t"
            />
            <div className="p-4">
              <h3 className="font-semibold">{art.title}</h3>
              <p className="text-sm text-gray-600">₹{art.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
