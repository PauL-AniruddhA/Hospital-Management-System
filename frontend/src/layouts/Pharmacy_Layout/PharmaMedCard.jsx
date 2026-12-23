
import {
  Heart,
  ShoppingCart,
  Pill,
  Package,
  Star,
  Check,
} from "lucide-react";

import "../../styles/Layouts/Pharmacy-MedCard.css";

const formatINR = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

export default function PharmaMedCard({
  product,
  isWishlisted,
  cartQuantity = 0,
  isCartAnimating = false,
  onToggleWishlist,
  onAddToCart,
  categoryLabel,
}) {
  const inStock = Number(product.stock) > 0;
  const mrp = Number(product.mrp) || 0;
  const discount = Number(product.discount) || 0;

  const sellingPrice =
    product.price != null
      ? Number(product.price)
      : discount > 0
        ? Math.round(mrp * (1 - discount / 100))
        : mrp;

  return (
    <article className="epharma-product-card">

      {/* PRODUCT IMAGE */}
      <div className="epharma-product-image">
        <img
          src={product.image}
          alt={product.name}
          className="epharma-product-photo"
        />

        <span className="epharma-image-category">
          <Pill size={10} />
          {categoryLabel || product.category}
        </span>

        <button
          type="button"
          className={`epharma-wishlist ${isWishlisted ? "active" : ""}`}
          aria-label="Toggle wishlist"
          aria-pressed={isWishlisted}
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart
            size={12}
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="epharma-product-info">

        <div className="epharma-product-heading">
          <div className="epharma-product-title">
            <h3>{product.name}</h3>
            <p className="epharma-product-brand">{product.brand}</p>
          </div>

          {product.stock != null && (
            <span
              className={`epharma-stock-status ${
                inStock ? "" : "out-of-stock"
              }`}
            >
              {inStock ? (
                <>
                  <Check size={11} />
                  In Stock
                </>
              ) : (
                "Out of Stock"
              )}
            </span>
          )}
        </div>

        {product.description && (
          <p className="epharma-product-description">
            {product.description}
          </p>
        )}

        <div className="epharma-product-meta-row">
          <div className="epharma-product-specifications">

            {product.strength && (
              <span>
                <Pill size={13} />
                {product.strength}
              </span>
            )}

            {product.packSize && (
              <span>
                <Package size={13} />
                {product.packSize}
              </span>
            )}

          </div>
        </div>

        {/* RATING */}
        <div className="epharma-rating">
          <Star size={14} fill="currentColor" />
          <strong>{product.rating}</strong>
          <span>
            ({Number(product.reviews || 0).toLocaleString("en-IN")} reviews)
          </span>
        </div>

        {/* PURCHASE BAR */}
        <div className="epharma-product-purchase">

          {/* PRICE + DISCOUNT SECTION */}
          <div className="epharma-purchase-state">

            <div className="epharma-product-pricing">

              {discount > 0 && (
                <div className="epharma-product-mrp">
                  <span>MRP:</span>
                  <del>{formatINR(mrp)}</del>
                </div>
              )}

              <strong>{formatINR(sellingPrice)}</strong>

            </div>

            <div className="epharma-purchase-state-divider" />

            {discount > 0 && (
              <div className="epharma-product-offer">
                <span className="epharma-offer-badge">
                  {discount}% OFF
                </span>
              </div>
            )}

          </div>

          {/* CART STATUS BUTTON */}
          <button
            type="button"
            className={`epharma-add-to-cart ${
              isCartAnimating ? "is-success" : ""
            } ${!inStock ? "out-of-stock" : ""}`}
            disabled={!inStock || isCartAnimating}
            onClick={() => onAddToCart(product)}
            aria-label={
              isCartAnimating
                ? `${product.name} added to cart`
                : `Add ${product.name} to cart`
            }
            aria-live="polite"
          >

            {/* CART ICON */}
            <span className="epharma-cart-icon">
              <ShoppingCart size={17} strokeWidth={2.2} />
            </span>

            {/* SUCCESS ICON */}
            <span className="epharma-cart-success-icon">
              <Check size={19} strokeWidth={2.8} />
            </span>

            {/* QUANTITY BADGE */}
            {cartQuantity > 0 && !isCartAnimating && (
              <span className="epharma-cart-count">
                {cartQuantity > 9 ? "9+" : cartQuantity}
              </span>
            )}

          </button>

        </div>

      </div>
    </article>
  );
}
