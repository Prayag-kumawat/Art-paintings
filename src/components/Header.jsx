import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiGrid,
  FiSearch,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { user, signout } = useAuth();
  const { cartItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const cartCount = cartItems?.length || 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signout();
    navigate("/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-black font-bold text-xl font-serif">A</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-white font-serif">
            Art<span className="text-primary font-sans">Palette</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors text-white/80">Home</Link>
          <Link to="/gallery" className="text-sm font-medium hover:text-primary transition-colors text-white/80">Gallery</Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors text-white/80">About</Link>
          <Link to="/contact" className="text-sm font-medium hover:text-primary transition-colors text-white/80">Contact</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          {user?.role === "Admin" && (
            <Link
              to="/admin/dashboard"
              className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors text-sm font-semibold"
            >
              <FiGrid size={18} /> Admin
            </Link>
          )}

          <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors text-white">
            <FiShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {!user ? (
            <Link to="/auth/signin" className="btn-premium py-2 px-5 text-sm hidden md:block">
              Signin
            </Link>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="p-2 hover:bg-white/5 rounded-full transition-colors text-white">
                <FiUser size={22} />
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-red-500/20 text-red-400 rounded-full transition-colors"
              >
                <FiLogOut size={22} />
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 bg-black/95 z-40 transition-transform duration-500 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-serif">
          <Link onClick={() => setIsOpen(false)} to="/" className="hover:text-primary transition-colors text-white">Home</Link>
          <Link onClick={() => setIsOpen(false)} to="/gallery" className="hover:text-primary transition-colors text-white">Gallery</Link>
          <Link onClick={() => setIsOpen(false)} to="/contact" className="hover:text-primary transition-colors text-white">Contact</Link>
          {user?.role === "Admin" && (
            <Link onClick={() => setIsOpen(false)} to="/admin/dashboard" className="text-primary">Admin Panel</Link>
          )}
          <hr className="w-20 border-white/10" />
          {!user ? (
            <Link onClick={() => setIsOpen(false)} to="/auth/signin" className="btn-premium px-10">Signin</Link>
          ) : (
            <button onClick={handleLogout} className="text-red-400">Logout</button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
