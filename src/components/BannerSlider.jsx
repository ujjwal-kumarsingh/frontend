import { useEffect, useState } from "react";
import "./BannerSlider.css";

const slides = [
  {
    title: "Top Electronics",
    subtitle: "Mega Savings Today",
    cta: "See Offers",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
    bg: "#e6f0ff",
  },
  {
    title: "Amazon Fashion",
    subtitle: "Starting from ₹299",
    cta: "Explore Fashion",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop",
    bg: "#ffe9e9",
  },
  {
    title: "Home Essentials",
    subtitle: "Up to 55% OFF",
    cta: "Shop Now",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop",
    bg: "#fffbe6",
  },
];

export default function BannerSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // auto-scroll every 4s
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  return (
    <section className="banner" style={{ background: slide.bg }}>
      <div className="banner-left">
        <h1>{slide.title}</h1>
        <p className="subtitle">{slide.subtitle}</p>
        <button className="cta">{slide.cta}</button>
      </div>
      <div className="banner-right">
        <img src={slide.image} alt={slide.title} />
      </div>
    </section>
  );
}
