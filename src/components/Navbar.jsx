export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        <a href="/" className="flex items-center gap-3">
          <img src="/images/logo.jpeg" className="w-9 h-9" />
          <span className="font-semibold text-lg text-emerald-700">YourBrand</span>
        </a>

        <a
          href="#download"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 transition active:scale-95"
        >
          Download App
        </a>
      </div>
    </header>
  );
}
