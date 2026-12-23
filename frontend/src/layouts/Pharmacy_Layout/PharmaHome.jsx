
import { useState, useCallback } from "react";
import { Outlet, useLocation } from "react-router-dom";

import PharmaTopbar from "./PharmaTopbar";
import PharmaFooter from "./PharmaFooter";

import EpharmaCart from "../../pages/pharmacy/Users/EpharmaCart";

export default function PharmaHome() {

  const location = useLocation();

  // Hide footer on checkout page
  const hideFooter = location.pathname === "/pharmacy/checkout";

  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [cartFeedback, setCartFeedback] = useState({});

  // CART MODAL VISIBILITY
  const [isCartOpen, setIsCartOpen] = useState(false);

  // CART COUNT
  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  // ADD TO CART
  const addToCart = useCallback((product) => {
    if (product.prescription) {
      alert("A valid prescription is required for this medicine.");
      return;
    }

    if (!product.stock || product.stock <= 0) return;

    setCart((previous) => ({
      ...previous,
      [product.id]: (previous[product.id] || 0) + 1,
    }));

    setCartFeedback((previous) => ({
      ...previous,
      [product.id]: true,
    }));

    setTimeout(() => {
      setCartFeedback((previous) => ({
        ...previous,
        [product.id]: false,
      }));
    }, 1000);

  }, []);

  // TOGGLE WISHLIST
  const toggleWishlist = useCallback((productId) => {
    setWishlist((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    );
  }, []);

  // SHARED DATA
  const sharedData = {
    search,
    setSearch,
    cart,
    setCart,
    cartCount,
    wishlist,
    cartFeedback,
    addToCart,
    toggleWishlist,
  };

  return (
    <div className="epharma-store">

      {/* HEADER */}
      <PharmaTopbar
        {...sharedData}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* PAGE CONTENT */}
      <main className="epharma-main">
        <Outlet context={sharedData} />
      </main>

      {/* CART MODAL */}
      <EpharmaCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        setCart={setCart}
      />

      {/* CONDITIONAL FOOTER */}
      {!hideFooter && <PharmaFooter />}

    </div>
  );
}
