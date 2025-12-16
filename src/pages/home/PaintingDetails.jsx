import { useParams } from "react-router-dom";
import { useState } from "react";
import paintings from "../../data/data.json";
import { useCart } from "../context/CartContext";

const PaintingDetails = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const painting = paintings.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(painting?.images.cover);

  if (!painting) return <p>Painting not found</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
      {/* IMAGE GALLERY */}
      <div>
        <img
          src={activeImage}
          alt={painting.title}
          className="w-full h-[450px] object-cover rounded-xl cursor-zoom-in"
        />

        <div className="flex gap-3 mt-4">
          {painting.images.gallery.map((img) => (
            <img
              key={img}
              src={img}
              onClick={() => setActiveImage(img)}
              className={`w-20 h-20 object-cover rounded cursor-pointer border ${
                activeImage === img ? "border-black" : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* DETAILS */}
      <div>
        <h1 className="text-3xl font-serif mb-2">{painting.title}</h1>
        <p className="text-gray-600">{painting.category}</p>

        <p className="text-2xl font-semibold mt-4">₹{painting.price}</p>

        <p className="mt-6 text-sm text-gray-700">{painting.description}</p>

        <ul className="mt-6 text-sm text-gray-600 space-y-2">
          <li>Medium: {painting.medium}</li>
          <li>
            Size: {painting.size.width} × {painting.size.height}{" "}
            {painting.size.unit}
          </li>
          <li>Orientation: {painting.orientation}</li>
          <li>Ready to ship: {painting.shipping.readyToShip ? "Yes" : "No"}</li>
        </ul>

        <button
          onClick={() => addToCart(painting)}
          className="mt-8 bg-black text-white px-6 py-3 rounded-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PaintingDetails;
