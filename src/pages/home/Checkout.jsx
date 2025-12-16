import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cartTotal } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-serif mb-6">Checkout</h1>

      <form className="grid md:grid-cols-2 gap-8">
        {/* SHIPPING */}
        <div className="space-y-4">
          <input
            className="border p-3 rounded w-full"
            placeholder="Full Name"
          />
          <input className="border p-3 rounded w-full" placeholder="Email" />
          <input className="border p-3 rounded w-full" placeholder="Address" />
          <input className="border p-3 rounded w-full" placeholder="City" />
          <input className="border p-3 rounded w-full" placeholder="Pincode" />
        </div>

        {/* SUMMARY */}
        <div className="bg-gray-50 p-6 rounded">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          <p className="mb-2">Total: ₹{cartTotal}</p>
          <button className="w-full bg-black text-white py-3 rounded mt-4">
            Pay Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
