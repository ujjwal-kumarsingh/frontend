// src/pages/EcommerceProcurement.jsx
import { useEffect, useMemo, useState } from "react";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import CartSummary from "../components/CartSummary";
import InvoicePreview from "../components/InvoicePreview";
import OrderTracker from "../components/OrderTracker";
import PriceControls from "../components/PriceControls";
import api from "../services/api";

// Mock categories and products (replace with API later)
const Categories = [
  { name: "EcommerceProcurement", path: "EcommerceProcurement" },

  { name: "categoryfilter", path: "categoryfilter" },
  { name: "productcard", path: "productcard" },
  { name: "cartsummary", path: "cartsummary" },
  { name: "invoicepreview", path: "invoicepreview" },
  { name: "ordertracker", path: "ordertracker" },
  { name: "pricecontrols", path: "pricecontrols" }
];

const MOCK_PRODUCTS = [
  {
    id: "HW-LAP-001",
    category: "hardware",
    name: "Pro Laptop 14”",
    price: 95000,
    taxRate: 18,
    warrantyMonths: 24,
    serializable: true,
    serialPrefix: "GTPL-LAP",
    specs: { cpu: "Intel i7", ram: "16GB", storage: "512GB SSD", os: "Windows 11 Pro" },
    datasheetUrl: "/docs/pro-laptop-14.pdf",
    compatibility: ["Docking Station X", "USB-C Hub Pro"],
    stock: 12,
    discount: { type: "percentage", value: 10 }, // B2B volume/contract discount example
  },
  {
    id: "SW-OFF-365",
    category: "software",
    name: "Office 365 Business",
    price: 7800,
    taxRate: 18,
    warrantyMonths: 0,
    serializable: false,
    specs: { seats: "1 user/year", license: "SaaS", support: "Standard" },
    datasheetUrl: "/docs/office365.pdf",
    compatibility: ["Windows 10/11", "macOS"],
    stock: 100,
    discount: { type: "flat", value: 300 }, // promo discount
  },
  {
    id: "SV-MNT-ADV",
    category: "services",
    name: "Advanced Maintenance (Annual)",
    price: 25000,
    taxRate: 18,
    warrantyMonths: 0,
    serializable: false,
    specs: { coverage: "24x7", response: "4 hours", onsite: "Yes" },
    datasheetUrl: "/docs/maintenance-advanced.pdf",
    compatibility: ["All GTPL-supported hardware"],
    stock: 9999,
    discount: null,
  },
  {
    id: "NW-RTR-AX",
    category: "networking",
    name: "AX Gigabit Router",
    price: 12500,
    taxRate: 18,
    warrantyMonths: 12,
    serializable: true,
    serialPrefix: "GTPL-RT",
    specs: { wifi: "Wi-Fi 6", ports: "4 LAN", throughput: "1 Gbps" },
    datasheetUrl: "/docs/ax-router.pdf",
    compatibility: ["Pro Laptop 14”", "Office 365"],
    stock: 30,
    discount: { type: "percentage", value: 5 },
  },
  {
    id: "SEC-ENDPOINT",
    category: "security",
    name: "Endpoint Security Suite",
    price: 15000,
    taxRate: 18,
    warrantyMonths: 0,
    serializable: false,
    specs: { features: "AV + EDR", mgmt: "Cloud Console", users: "10" },
    datasheetUrl: "/docs/endpoint-security.pdf",
    compatibility: ["Windows 11", "macOS"],
    stock: 50,
    discount: null,
  },
];

export default function EcommerceProcurement() {
  const [mode, setMode] = useState("B2C"); // B2B or B2C
  const [category, setCategory] = useState("hardware");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [currency, setCurrency] = useState("INR"); // future: multi-currency
  const [invoicePreviewOpen, setInvoicePreviewOpen] = useState(false);

  // In real app, fetch from API
  useEffect(() => {
    // api.get("/products?category=" + category).then(...)
  }, [category]);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.category === category &&
        (query.trim() === "" ||
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          Object.values(p.specs).join(" ").toLowerCase().includes(query.toLowerCase()))
    );
  }, [category, query]);

  const addToCart = (product, qty = 1) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx].qty = Math.min(updated[idx].qty + qty, product.stock);
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          taxRate: product.taxRate,
          qty: Math.min(qty, product.stock),
          discount: product.discount,
          warrantyMonths: product.warrantyMonths,
          serializable: product.serializable,
          serialPrefix: product.serialPrefix,
        },
      ];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id, qty) =>
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item))
    );

  const clearCart = () => setCart([]);

  return (
    <div style={styles.wrap}>
      <header style={styles.header}>
        <h1 style={{ margin: 0 }}>GTPL Procurement</h1>
        <div style={styles.headerControls}>
          <div>
            <label style={styles.label}>Mode:</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              style={styles.select}
            >
              <option>B2C</option>
              <option>B2B</option>
            </select>
          </div>
          <div>
            <label style={styles.label}>Currency:</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              style={styles.select}
            >
              <option>INR</option>
            </select>
          </div>
          <button
            onClick={() => setInvoicePreviewOpen(true)}
            style={styles.primary}
            disabled={cart.length === 0}
            title="Preview invoice"
          >
            Invoice preview
          </button>
        </div>
      </header>

      <section style={styles.toolbar}>
        <CategoryFilter
          categories={Categories}
          value={category}
          onChange={setCategory}
        />
        <input
          placeholder="Search products/specs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.search}
        />
        <PriceControls mode={mode} />
      </section>

      <section style={styles.grid}>
        {filteredProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            mode={mode}
            onAdd={(qty) => addToCart(p, qty)}
          />
        ))}
        {filteredProducts.length === 0 && (
          <p style={{ gridColumn: "1/-1", color: "#888" }}>
            No products found for this category or search.
          </p>
        )}
      </section>

      <aside style={styles.sidebar}>
        <CartSummary
          cart={cart}
          mode={mode}
          currency={currency}
          onRemove={removeFromCart}
          onQty={updateQty}
          onClear={clearCart}
        />
        <OrderTracker status="Ready to place" etaDays={2} />
        <button
          style={styles.checkout}
          disabled={cart.length === 0}
          onClick={() => alert("Checkout: integrate payment gateway here")}
          title="Proceed to payment"
        >
          Proceed to payment
        </button>
      </aside>

      {invoicePreviewOpen && (
        <InvoicePreview cart={cart} mode={mode} onClose={() => setInvoicePreviewOpen(false)} />
      )}
    </div>
  );
}

const styles = {
  wrap: { display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, padding: "20px 24px" },
  header: { gridColumn: "1/-1", display: "flex", alignItems: "center", justifyContent: "space-between" },
  headerControls: { display: "flex", gap: 12, alignItems: "center" },
  label: { fontSize: 12, color: "#666", marginRight: 6 },
  select: { padding: "6px 8px" },
  primary: { padding: "8px 12px", background: "#0a7cff", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" },
  toolbar: { display: "flex", gap: 12, alignItems: "center" },
  search: { flex: 1, padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6 },
  grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 },
  sidebar: { display: "flex", flexDirection: "column", gap: 12, position: "sticky", top: 16, height: "fit-content" },
  checkout: { padding: "10px 12px", background: "#111", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" },
};
