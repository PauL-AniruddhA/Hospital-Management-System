import { useEffect, useMemo } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Tag, ShoppingCart } from "lucide-react";

// 👉 Move PHARMACY_PRODUCTS out of EpharmaShop.jsx into this shared file
//    and import it in BOTH places. Adjust path as per your structure.

import "../../../styles/Pharmacy/Users/Pharma-Cart.css";
import { PHARMACY_PRODUCTS } from "../Public/EpharmaHome";
import { useNavigate } from "react-router-dom";

const FREE_DELIVERY_AT = 499;
const DELIVERY_FEE = 49;

const formatINR = (v) => `₹${Number(v).toLocaleString("en-IN")}`;

const getPrice = (p) => {
  const mrp = Number(p.mrp) || 0;
  const discount = Number(p.discount) || 0;
  if (p.price != null) return Number(p.price);
  return discount > 0 ? Math.round(mrp * (1 - discount / 100)) : mrp;
};

export default function EpharmaCart({ isOpen, onClose, cart, setCart }) {
  const items = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = PHARMACY_PRODUCTS.find((p) => String(p.id) === id);
          return product && qty > 0 ? { product, qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, { product, qty }) => s + getPrice(product) * qty, 0);
    const mrpTotal = items.reduce((s, { product, qty }) => s + (Number(product.mrp) || getPrice(product)) * qty, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;
    return { subtotal, savings: mrpTotal - subtotal, delivery, total: subtotal + delivery };
  }, [items]);

  const itemCount = items.reduce((s, i) => s + i.qty, 0);
  const remainingForFree = Math.max(0, FREE_DELIVERY_AT - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_DELIVERY_AT) * 100);


  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    // lock page scroll, hide scrollbar, compensate its width (no layout shift)
    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const prev = { overflow: root.style.overflow, padding: root.style.paddingRight };

    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbarWidth}px`;
    root.style.setProperty("--epharma-scrollbar-comp", `${scrollbarWidth}px`);

    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev.overflow;
      root.style.paddingRight = prev.padding;
      root.style.removeProperty("--epharma-scrollbar-comp");
    };
  }, [isOpen, onClose]);

  const changeQty = (product, delta) =>
    setCart((prev) => {
      const next = (prev[product.id] || 0) + delta;
      const max = Number(product.stock) || Infinity;
      const copy = { ...prev };
      if (next <= 0) delete copy[product.id];
      else copy[product.id] = Math.min(next, max);
      return copy;
    });

  const removeItem = (id) =>
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  const navigate = useNavigate();
  const handleCheckout = () => {
    onClose();
    navigate("/pharmacy/checkout");
  };

  return (
    <div className={`epharma-cart-root ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div className="epharma-cart-overlay" onClick={onClose} />

      <aside className="epharma-cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        {/* HEADER */}
        <header className="epharma-cart-hero">
          <div className="epharma-cart-hero-left">
            <div className="epharma-cart-hero-icon">
              <ShoppingCart size={25} strokeWidth={1.9} />
            </div>
            <div className="epharma-cart-hero-content">
              <h2>Your Cart</h2>
              <div className="epharma-cart-hero-subtitle">
                <span className="epharma-cart-hero-item-count">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
                <span className="epharma-cart-hero-separator">
                  ready for checkout
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="epharma-cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="epharma-cart-empty">
            <ShoppingBag size={48} strokeWidth={1.5} />
            <h3>Your cart is empty</h3>
            <p>Add medicines and healthcare products to get started.</p>
            <button type="button" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            {/* FREE DELIVERY PROGRESS */}
            <section className="epharma-cart-delivery">

              <div className="epharma-cart-delivery-icon">
                <Truck size={19} />
              </div>

              <div className="epharma-cart-delivery-content">

                <p>
                  {remainingForFree > 0 ? (
                    <>
                      Add{" "}
                      <b>{formatINR(remainingForFree)}</b>{" "}
                      more for free delivery
                    </>
                  ) : (
                    <>
                      You've unlocked{" "}
                      <b>Free Delivery!</b> 🎉
                    </>
                  )}
                </p>

                <div className="epharma-cart-progress">
                  <span
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

              </div>

            </section>

            {/* ITEMS */}
            {/* <ul className="epharma-cart-items">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="epharma-cart-item">
                  <img src={product.image} alt={product.name} />

                  <div className="epharma-cart-item-info">
                    <h4>{product.name}</h4>
                    <p>{[product.strength, product.packSize].filter(Boolean).join(" • ")}</p>

                    <div className="epharma-cart-item-bottom">
                      <div className="epharma-cart-qty">
                        <button type="button" onClick={() => changeQty(product, -1)} aria-label="Decrease quantity">
                          <Minus size={14} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(product, 1)}
                          disabled={qty >= product.stock}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong>{formatINR(getPrice(product) * qty)}</strong>
                    </div>
                  </div>

                  <button type="button" className="epharma-cart-remove" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name}`}>
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul> */}
            <main className="epharma-cart-content">

              <ul className="epharma-cart-items">

                {items.map(({ product, qty }) => (

                  <li
                    key={product.id}
                    className="epharma-cart-item"
                  >

                    {/* PRODUCT IMAGE */}
                    <div className="epharma-cart-product-image">
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="epharma-cart-item-info">

                      <h4>{product.name}</h4>

                      <p>
                        {[
                          product.strength,
                          product.packSize,
                        ]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>

                      {/* QUANTITY AND PRICE */}
                      <div className="epharma-cart-item-bottom">

                        <div className="epharma-cart-qty">

                          <button
                            type="button"
                            onClick={() =>
                              changeQty(product, -1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{qty}</span>

                          <button
                            type="button"
                            onClick={() =>
                              changeQty(product, 1)
                            }
                            disabled={
                              qty >= product.stock
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>

                        </div>

                        <strong>
                          {formatINR(
                            getPrice(product) * qty
                          )}
                        </strong>

                      </div>

                    </div>

                    {/* REMOVE PRODUCT */}
                    <button
                      type="button"
                      className="epharma-cart-remove"
                      onClick={() =>
                        removeItem(product.id)
                      }
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={15} />
                    </button>

                  </li>

                ))}

              </ul>

            </main>

            {/* SUMMARY */}
            {/* <div className="epharma-cart-footer">
              <dl>
                <div><dt>Subtotal</dt><dd>{formatINR(totals.subtotal)}</dd></div>
                {totals.savings > 0 && (
                  <div className="is-saving"><dt>You save</dt><dd>− {formatINR(totals.savings)}</dd></div>
                )}
                <div><dt>Delivery</dt><dd>{totals.delivery === 0 ? "FREE" : formatINR(totals.delivery)}</dd></div>
                <div className="is-total"><dt>Total</dt><dd>{formatINR(totals.total)}</dd></div>
              </dl>

              <button
                type="button"
                className="epharma-cart-checkout"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
              <button type="button" className="epharma-cart-clear" onClick={() => setCart({})}>Clear cart</button>
            </div> */}

            <footer className="epharma-cart-footer">

              <div className="epharma-cart-footer-content">

                {/* SAVINGS */}
                <div className="epharma-cart-saving">

                  <div className="epharma-cart-footer-icon">
                    <Tag size={15} />
                  </div>

                  <div className="epharma-cart-footer-info">
                    <span>You save</span>

                    <strong>
                      {formatINR(totals.savings)}
                    </strong>
                  </div>

                </div>

                {/* DELIVERY */}
                <div className="epharma-cart-footer-delivery">

                  <div className="epharma-cart-footer-icon">
                    <Truck size={17} />
                  </div>

                  <div className="epharma-cart-footer-info">
                    <span>Delivery</span>

                    <strong>
                      {totals.delivery === 0
                        ? "FREE"
                        : formatINR(totals.delivery)}
                    </strong>
                  </div>
                </div>

                {/* PRICE */}
                <div className="epharmacart-totalprice">
                  <div className="epharma-cart-footer-info">
                    <span>PaY Total</span>
                    <strong>
                      {formatINR(totals.total)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* CHECKOUT */}
              <div className="epharma-cart-checkout_clear">
                <button type="button" className="epharma-cart-clear" onClick={() => setCart({})}>Clear cart</button>

                <button
                  type="button"
                  className="epharma-cart-checkout"
                  onClick={handleCheckout}
                >
                  <span>Tap to Checkout</span>
                  {/* <span className="epharma-cart-checkout-arrow"> → </span> */}
                </button>

              </div>

              {/* FREE DELIVERY HINT */}
              {remainingForFree > 0 && (
                <p className="epharma-cart-delivery-hint">
                  Add {formatINR(remainingForFree)} more
                  to unlock free delivery.
                </p>
              )}
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
