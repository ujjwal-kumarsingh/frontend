export default function Products() {
  const products = [
    { id: 1, name: "Smartphone X", price: "₹29,999", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop" },
    { id: 2, name: "Bluetooth Headphones", price: "₹1,499", image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=1200&auto=format&fit=crop" },
    { id: 3, name: "Gaming Keyboard", price: "₹2,999", image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop" },
    { id: 4, name: "4K TV", price: "₹34,999", image: "https://images.unsplash.com/photo-1593359677879-4297c82be09a?q=80&w=1200&auto=format&fit=crop" },
  ];

  return (
    <section>
      <h2>Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 18 }}>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #e8e8e8", borderRadius: 10, padding: 12 }}>
            <img src={p.image} alt={p.name} style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button style={{ background: "#0b5ed7", color: "#fff", border: 0, padding: "8px 14px", borderRadius: 6 }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
