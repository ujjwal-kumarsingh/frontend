import { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";

export default function ProductCard({ product, mode, onAdd }) {
  const [qty, setQty] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  const price = product.price;
  const discountValue =
    product.discount?.type === "percentage"
      ? Math.round((price * product.discount.value) / 100)
      : product.discount?.type === "flat"
      ? product.discount.value
      : 0;

  const b2bExtraDiscount = mode === "B2B" ? Math.round(price * 0.03) : 0;
  const effectivePrice = Math.max(price - discountValue - b2bExtraDiscount, 0);

  return (
    <div className="product-card">
      {/* Wishlist icon */}
      <button
        className={`wishlist-btn ${wishlist ? "active" : ""}`}
        onClick={() => setWishlist(!wishlist)}
      >
        <FaHeart />
      </button>

      {/* Product image */}
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>

      {/* Product info */}
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <span className="product-id">{product.id}</span>

        {/* Price */}
        <p className="product-price">
          ₹{price.toLocaleString()}{" "}
          {discountValue || b2bExtraDiscount ? (
            <span className="product-discount">
              ₹{effectivePrice.toLocaleString()}
            </span>
          ) : null}
        </p>

        {/* Rating stars */}
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} color={i < (product.rating || 4) ? "#ffc107" : "#ddd"} />
          ))}
        </div>

        {/* Specs */}
        <ul className="product-specs">
          <li><b>Specs:</b> {Object.entries(product.specs).map(([k,v]) => `${k}: ${v}`).join(", ")}</li>
          <li><b>Warranty:</b> {product.warrantyMonths} months</li>
          <li><b>Tax rate:</b> {product.taxRate}%</li>
          <li><b>Compat:</b> {product.compatibility.join(", ")}</li>
          <li><b>Datasheet:</b> <a href={product.datasheetUrl} target="_blank">Download</a></li>
          <li><b>Stock:</b> {product.stock}</li>
        </ul>

        {/* Actions */}
        <div className="product-actions">
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value || "1", 10))}
            className="product-qty"
          />
          <button
            onClick={() => onAdd(qty)}
            disabled={product.stock <= 0}
            className="product-btn"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
