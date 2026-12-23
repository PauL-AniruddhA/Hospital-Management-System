import { Link } from "react-router-dom";
import {
  Truck, Headset, Plus, MapPin, Search, ShoppingCart, Heart, UserRound,
} from "lucide-react";

export default function PharmaTopbar({
  search = "",
  setSearch = () => { },
  cartCount = 0,
  wishlist = [],
  onCartClick = () => { },
  onWishlistClick,
  onAccountClick,
}) {
  const submitSearch = (event) => {
    event.preventDefault();
    (document.getElementById("medicine-search-results") || document.getElementById("products"))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="epharma-header">
      <div className="epharma-topbar">
        <div className="epharma-container epharma-topbar-inner">
          <div className="epharma-topbar-message"><Truck size={15} /><span>Free delivery on orders of ₹499 or more</span></div>
          <div className="epharma-topbar-links">
            <a href="mailto:support@amspharma.com"><Headset size={14} /> 24/7 Support</a>
            <a href="mailto:support@amspharma.com">Need Help?</a>
            <Link to="/pharmacy/orders">Track Order</Link>
          </div>
        </div>
      </div>

      <div className="epharma-container epharma-header-main">
        <Link to="/pharmacy" className="epharma-logo" aria-label="AMS Pharma home">
          <span className="epharma-logo-icon"><Plus size={27} strokeWidth={3} /></span>
          <span className="epharma-logo-text">
            <span className="epharma-logo-textarea">
              <strong className="epharma-logo-textarea-a">ams</strong>
              <strong className="epharma-logo-textarea-b">Pharma</strong>
            </span>
            <span>YOUR HEALTH, OUR PRIORITY</span>
          </span>
        </Link>

        <div className="epharma-location">
          <MapPin size={19} />
          <div><span>Deliver to</span><strong>Guwahati, Assam</strong></div>
        </div>

        <form className="epharma-search" onSubmit={submitSearch} role="search">
          <Search size={19} aria-hidden="true" />
          <input type="search" placeholder="Search medicines, healthcare products..."
            value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search pharmacy products" />
          <button type="submit">Search</button>
        </form>

        <div className="epharma-header-actions">
          <button className="epharma-header-action" type="button" onClick={onWishlistClick}
            aria-label={`Wishlist, ${wishlist.length} saved items`}>
            <Heart size={21} /><span>Wishlist</span>
            {wishlist.length > 0 && <b className="epharma-cart-count">{wishlist.length}</b>}
          </button>
          <button className="epharma-header-action" type="button" onClick={onAccountClick}>
            <UserRound size={21} /><span>Account</span>
          </button>
          <button className="epharma-cart-button" type="button" onClick={onCartClick}
            aria-label={`Open cart, ${cartCount} items`}>
            <ShoppingCart size={21} /><span>Cart</span>
            {cartCount > 0 && <b className="epharma-cart-count">{cartCount}</b>}
          </button>
        </div>
      </div>
    </header>
  );
}
