import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiShield, FiLock, FiCheckCircle } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shippingData, setShippingData] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "India",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setShippingData({ ...shippingData, [e.target.name]: e.target.value });
  };

  const processPayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      setLoading(false);
      return;
    }

    try {
      // 1. Create order in Backend
      const orderData = {
        orderItems: cartItems.map((item) => ({
          name: item.title,
          qty: item.qty,
          image: item.images?.find((img) => img.isCover)?.url || item.images[0]?.url,
          price: item.price,
          painting: item._id,
        })),
        shippingAddress: shippingData,
        paymentMethod: "Razorpay",
        totalPrice: subtotal,
      };

      const { data } = await api.post("/orders", orderData);
      const { razorpayOrder, order: backendOrder } = data;

      // 2. Open Razorpay Modal
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_dummy_key", 
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "ArtPalette Store",
        description: `Order for ${backendOrder._id}`,
        image: "https://your-logo-url.com/logo.png",
        order_id: razorpayOrder.id,
        handler: async (response) => {
          try {
            // 3. Verify payment in Backend
            const verifyRes = await api.post("/orders/verify", {
              ...response,
              orderId: backendOrder._id,
            });

            if (verifyRes.data.success) {
              clearCart();
              navigate("/profile"); // Navigate to profile or success page
              alert("Payment Successful! Your masterpiece is on its way.");
            }
          } catch (error) {
            console.error("Verification failed:", error);
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
          contact: "9999999999",
        },
        theme: {
          color: "#00f2fe",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <FiArrowLeft size={24} />
        </button>
        <h1 className="text-4xl font-serif font-bold">Secure <span className="text-primary">Checkout</span></h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Form Section */}
        <div className="lg:col-span-7">
          <form id="checkout-form" onSubmit={processPayment} className="space-y-8 animate-fade-in">
            <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiCheckCircle className="text-primary" /> Shipping Details
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Full Name</label>
                   <input type="text" value={user?.name} readOnly className="input-glass opacity-60 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Address</label>
                   <input type="email" value={user?.email} readOnly className="input-glass opacity-60 cursor-not-allowed" />
                </div>
              </div>

              <div className="space-y-2">
                 <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Delivery Address</label>
                 <textarea 
                   name="address" 
                   required
                   value={shippingData.address}
                   onChange={handleInputChange}
                   placeholder="Street, Landmark, Apartment..." 
                   className="input-glass h-24"
                 ></textarea>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                   <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">City</label>
                   <input 
                     type="text" 
                     name="city"
                     required
                     value={shippingData.city}
                     onChange={handleInputChange}
                     placeholder="e.g. Mumbai" 
                     className="input-glass" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Pincode</label>
                   <input 
                     type="text" 
                     name="postalCode"
                     required
                     value={shippingData.postalCode}
                     onChange={handleInputChange}
                     placeholder="110001" 
                     className="input-glass" 
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Country</label>
                   <input 
                     type="text" 
                     name="country"
                     readOnly
                     value={shippingData.country}
                     className="input-glass opacity-60" 
                   />
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                 <FiCheckCircle className="text-primary" /> Payment Method
              </h3>
              <div className="p-4 border border-primary/30 rounded-2xl bg-primary/5 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 glass rounded-full flex items-center justify-center">
                       <img src="https://razorpay.com/favicon.png" alt="Razorpay" className="w-6 h-6" />
                    </div>
                    <div>
                       <p className="font-bold">Razorpay Secure Checkout</p>
                       <p className="text-xs text-gray-500 text-gradient">Fast & Secure Payments</p>
                    </div>
                 </div>
                 <div className="w-6 h-6 rounded-full border-4 border-primary bg-primary shadow-[0_0_10px_rgba(0,242,250,0.5)]"></div>
              </div>
            </div>
          </form>
        </div>

        {/* Order Details Column */}
        <div className="lg:col-span-5">
           <div className="glass rounded-[2rem] p-8 sticky top-28 border-white/5 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[60px]"></div>
              
              <h2 className="text-2xl font-serif font-bold mb-8">Purchase Summary</h2>
              
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2 no-scrollbar mb-8">
                 {cartItems.map((item) => (
                    <div key={item._id} className="flex gap-4 items-center">
                       <img src={item.images?.find(img => img.isCover)?.url || item.images[0]?.url} className="w-16 h-16 rounded-lg object-cover" alt="" />
                       <div className="flex-1">
                          <p className="text-sm font-bold truncate">{item.title}</p>
                          <p className="text-xs text-gray-500">{item.qty} × ₹{item.price.toLocaleString()}</p>
                       </div>
                    </div>
                 ))}
              </div>

              <div className="space-y-4 mb-8 pt-4 border-t border-white/5">
                 <div className="flex justify-between text-gray-400">
                    <span>Selected Items ({cartItems.length})</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between text-gray-400">
                    <span>Shipping fee</span>
                    <span className="text-primary uppercase text-xs font-bold">Complimentary</span>
                 </div>
                 <div className="h-px bg-white/10 my-4"></div>
                 <div className="flex justify-between text-2xl font-bold font-serif">
                    <span>Total Amount</span>
                    <span className="text-primary">₹{subtotal.toLocaleString()}</span>
                 </div>
              </div>

              <button 
                type="submit" 
                form="checkout-form"
                disabled={loading}
                className={`btn-premium w-full py-5 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold ${loading ? 'opacity-50 cursor-wait' : ''}`}
              >
                {loading ? "Processing..." : <><FiLock /> Buy Masterpiece Now</>}
              </button>

              <div className="mt-8 flex items-center justify-center gap-4 text-gray-500 text-[10px] uppercase tracking-widest">
                 <div className="flex items-center gap-1">
                    <FiShield className="text-primary text-xs" /> 100% Encrypted
                 </div>
                 <div className="flex items-center gap-1">
                    <FiLock className="text-primary text-xs" /> SSL SECURE
                 </div>
              </div>
           </div>
        </div>
      </div>
      
      <div className="h-24" />
    </div>
  );
};

export default Checkout;
