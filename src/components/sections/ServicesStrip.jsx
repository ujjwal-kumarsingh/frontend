const services = [
  { title: "System Integration", desc: "Enterprise-grade orchestration of infra & apps" },
  { title: "AI Solutions", desc: "Chat, search, automation & knowledge engines" },
  { title: "E‑Commerce", desc: "Procurement experiences with real-time pricing" },
  { title: "CRM & Support", desc: "Complaint routing, SLAs & smart ticketing" },
  { title: "Media & Design", desc: "Films, animations & brand storytelling" },
];

export default function ServicesStrip() {
  return (
    <section id="services" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-6">Services</h2>
        <div className="flex gap-6 overflow-x-auto md:overflow-visible snap-x">
          {services.map((s, i) => (
            <div
              key={i}
              className="snap-start min-w-[280px] md:min-w-0 md:flex-1 bg-brand-700 border border-brand-500/40 rounded-xl p-5
                         hover:-translate-y-1 hover:shadow-xl transition-transform duration-300"
              style={{ transformStyle: "preserve-3d" }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rx = ((y / rect.height) - 0.5) * -6;
                const ry = ((x / rect.width) - 0.5) * 6;
                e.currentTarget.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotateX(0deg) rotateY(0deg) translateY(0px)`;
              }}
            >
              <div className="font-medium text-lg">{s.title}</div>
              <p className="text-gray-300 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
