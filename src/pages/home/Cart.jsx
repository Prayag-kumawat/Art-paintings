import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft, FiShoppingBag } from "react-icons/fi";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
           <FiShoppingBag className="text-4xl text-gray-600" />
        </div>
        <h1 className="text-3xl font-serif font-bold mb-4">Your Gallery is Empty</h1>
        <p className="text-gray-500 mb-8 max-w-md">It seems you haven't selected any masterpieces yet. Explore our collection to find something that speaks to you.</p>
        <Link to="/gallery" className="btn-premium px-10">Discover Artworks</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-10">
         <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <FiArrowLeft size={24} />
         </button>
         <h1 className="text-4xl font-serif font-bold">Shopping <span className="text-primary">Cart</span></h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-6">
          {cartItems.map((item) => (
            <div key={item._id} className="glass rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-6 border-white/5 group hover:border-primary/20 transition-colors">
              <Link to={`/paintings/${item.slug}`} className="w-full md:w-40 aspect-square rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={item.images?.find(img => img.isCover)?.url || item.images[0]?.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/paintings/${item.slug}`} className="text-xl font-serif font-bold hover:text-primary transition-colors">{item.title}</Link>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                  <p className="text-xs text-primary font-bold tracking-widest uppercase mb-4">{item.category}</p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center glass rounded-lg border-white/10">
                    <button 
                      onClick={() => updateQuantity(item._id, item.qty - 1)}
                      className="p-2 hover:text-primary transition-colors"
                    >
                      <FiMinus size={16} />
                    </button>
                    <span className="w-10 text-center font-bold">{item.qty}</span>
                    <button 
                      onClick={() => updateQuantity(item._id, item.qty + 1)}
                      className="p-2 hover:text-primary transition-colors"
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Price</p>
                    <p className="text-xl font-bold font-serif">₹{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4">
          <div className="glass rounded-[2rem] p-8 sticky top-28 border-white/5">
            <h2 className="text-2xl font-serif font-bold mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tax (GST)</span>
                <span>Included</span>
              </div>
              <div className="h-px bg-white/10 my-4"></div>
              <div className="flex justify-between text-xl font-bold font-serif">
                <span>Total</span>
                <span className="text-primary text-2xl">₹{subtotal.toLocaleString()}</span>
              </div>
            </div>

            <Link 
              to="/checkout" 
              className="btn-premium w-full py-4 rounded-xl flex items-center justify-center gap-3 text-lg"
            >
              Proceed to Checkout
            </Link>
            
            <p className="text-center text-xs text-gray-500 mt-6">
              100% Secure Transaction via Razorpay
            </p>
          </div>
        </div>
      </div>
      
      <div className="h-24" />
    </div>
  );
};

export default Cart;
