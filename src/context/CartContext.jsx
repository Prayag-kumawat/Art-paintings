import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  /* ================= LOAD FROM STORAGE ================= */
  useEffect(() => {
    const storedCart = localStorage.getItem("art_cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  /* ================= SAVE TO STORAGE ================= */
  useEffect(() => {
    localStorage.setItem("art_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  /* ================= ADD TO CART ================= */
  const addToCart = (painting) => {
    const exists = cartItems.find((item) => item.id === painting.id);

    // original paintings → only one allowed
    if (exists) return;

    setCartItems((prev) => [...prev, { ...painting, quantity: 1 }]);
  };

  /* ================= REMOVE ================= */
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  /* ================= CLEAR ================= */
  const clearCart = () => {
    setCartItems([]);
  };

  /* ================= TOTAL ================= */
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        cartCount: cartItems.length,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
