import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0)
    return <p className="text-center py-20">Your cart is empty</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-serif mb-6">Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="flex gap-6 items-center border-b py-4">
          <img
            src={item.images.cover}
            className="w-24 h-24 object-cover rounded"
          />
          <div className="flex-1">
            <h3 className="font-serif">{item.title}</h3>
            <p className="text-sm text-gray-600">₹{item.price}</p>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="mt-6 flex justify-between items-center">
        <p className="text-lg font-semibold">Total: ₹{cartTotal}</p>
        <Link to="/checkout" className="bg-black text-white px-6 py-3 rounded">
          Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
