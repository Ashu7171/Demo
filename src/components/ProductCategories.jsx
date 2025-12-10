export default function ProductCategories() {
  const categories = [
    { title: "Milk", img: "/images/milk.jpeg" },
    { title: "Fruits", img: "/images/fruits.jpeg" },
    { title: "Bakery", img: "/images/bakery.jpeg" },
    { title: "Essentials", img: "/images/essentials.jpeg" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-3xl font-semibold text-slate-800">Product categories</h2>
        <p className="text-slate-600 mt-2">Explore our fresh items.</p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((c) => (
            <div
              key={c.title}
              className="bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col items-center hover:-translate-y-1"
            >
              <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden">
                <img src={c.img} className="w-full h-full object-cover" />
              </div>
              <p className="mt-3 text-sm font-medium text-emerald-700">{c.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
