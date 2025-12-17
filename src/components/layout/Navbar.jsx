export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-brand-900/60 border-b border-brand-500/30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent-500"></div>
          <span className="font-semibold tracking-wide">GTPL</span>
        </div>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#services" className="hover:text-accent-400">Services</a>
          <a href="#media" className="hover:text-accent-400">Media</a>
          <a href="#learn" className="hover:text-accent-400">Knowledge</a>
          <a href="/crm" className="px-3 py-1 rounded bg-accent-500 text-black font-medium">CRM</a>
        </nav>
      </div>
    </header>
  );
}
