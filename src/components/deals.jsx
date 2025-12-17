export default function Deals() {
  const cards = [
    { title: "Revamp your home in style", items: ["Wall art", "Vases", "Lighting"], img: "https://picsum.photos/seed/home/600/400" },
    { title: "Appliances for your home | Up to 55% off", items: ["Mixer", "Microwave", "Refrigerator"], img: "https://picsum.photos/seed/appliances/600/400" },
    { title: "Starting ₹149 | Headphones", items: ["Boat", "Boult", "Noise"], img: "https://picsum.photos/seed/headphones/600/400" },
    { title: "Automotive essentials | Up to 60% off", items: ["Seat covers", "Cleaning"], img: "https://picsum.photos/seed/auto/600/400" },
  ];
  return (
    <div className="container">
      <div className="grid">
        {cards.map((c, i) => (
          <div key={i} className="card">
            <img src={c.img} alt={c.title} />
            <div className="card-content">
              <strong>{c.title}</strong>
              <div className="row" style={{flexWrap:'wrap'}}>
                {c.items.map((x, j) => <span key={j} className="tag">{x}</span>)}
              </div>
              <a href="/products" className="btn btn-outline" style={{marginTop:8}}>Shop now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
