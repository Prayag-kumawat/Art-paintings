import paintings from "../../data/data.json";

const PaintingDetails = ({ id = 1 }) => {
  const art = paintings.find((p) => p.id === id);

  return (
    <div className="px-4 py-10 bg-[#f8f6f3]">
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <img
          src={art.image}
          alt={art.title}
          className="w-full h-96 object-cover rounded"
        />

        <div>
          <h1 className="text-3xl font-serif">{art.title}</h1>
          <p className="mt-2 text-gray-600">{art.description}</p>

          <p className="mt-4 text-xl font-semibold">₹{art.price}</p>

          <ul className="mt-4 text-sm text-gray-600">
            <li>Medium: {art.medium}</li>
            <li>Size: {art.size}</li>
            <li>Category: {art.category}</li>
          </ul>

          <button className="mt-6 bg-black text-white px-6 py-2 rounded">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaintingDetails;
