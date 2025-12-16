import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiGrid,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      {/* DESKTOP */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="font-serif text-xl font-bold text-slate-700">
          Art Painting
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <Link to="/">Home</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>

          {user?.role === "Admin" && (
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 text-indigo-600"
            >
              <FiGrid /> Admin
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/auth/signin">Sign In</Link>
              <Link
                to="/auth/signup"
                className="px-4 py-2 bg-black text-white rounded-md"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-6">
              {/* CART */}
              <Link to="/cart" className="relative">
                <FiShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* PROFILE */}
              <Link to="/profile">
                <FiUser size={22} />
              </Link>

              {/* LOGOUT */}
              <button
                onClick={signout}
                title="Sign Out"
                className="text-red-500"
              >
                <FiLogOut size={22} />
              </button>
            </div>
          )}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-slate-700"
          onClick={() => setOpen(true)}
        >
          <FiMenu size={26} />
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {open && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden">
          <div className="bg-white h-full w-[80%] p-6">
            <button
              className="mb-6 text-slate-700"
              onClick={() => setOpen(false)}
            >
              <FiX size={26} />
            </button>

            <nav className="flex flex-col gap-5 font-semibold text-slate-700">
              <Link onClick={() => setOpen(false)} to="/">
                Home
              </Link>
              <Link onClick={() => setOpen(false)} to="/gallery">
                Gallery
              </Link>
              <Link onClick={() => setOpen(false)} to="/contact">
                Contact
              </Link>

              {user?.role === "Admin" && (
                <Link
                  onClick={() => setOpen(false)}
                  to="/admin/dashboard"
                  className="flex items-center gap-2 text-indigo-600"
                >
                  <FiGrid /> Admin Dashboard
                </Link>
              )}

              <hr />

              {!user ? (
                <>
                  <Link onClick={() => setOpen(false)} to="/auth/signin">
                    Sign In
                  </Link>
                  <Link
                    onClick={() => setOpen(false)}
                    to="/auth/signup"
                    className="bg-black text-white py-2 rounded-md text-center"
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <Link onClick={() => setOpen(false)} to="/cart">
                    🛒 Cart
                  </Link>
                  <Link onClick={() => setOpen(false)} to="/profile">
                    👤 Profile
                  </Link>
                  <button
                    onClick={() => {
                      signout();
                      setOpen(false);
                    }}
                    className="text-left text-red-500"
                  >
                    🚪 Sign Out
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
