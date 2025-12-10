export default function Footer() {
  return (
    <footer className="bg-emerald-700 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">

        <div className="flex items-center gap-3">
          <img src="/images/logo.jpeg" className="w-9 h-9" />
          <div>
            <p className="font-semibold">YourBrand</p>
            <p className="text-white/80 text-sm">Freshness delivered.</p>
          </div>
        </div>

        <p className="text-white/70 text-sm">&copy; 2025 YourBrand. All rights reserved.</p>

      </div>
    </footer>
  );
}
