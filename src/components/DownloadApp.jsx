export default function DownloadApp() {
  return (
    <section id="download" className="bg-linear-to-r from-emerald-600 to-emerald-700 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16 flex flex-col lg:flex-row gap-10 items-center">

        <div className="flex-1">
          <h2 className="text-3xl font-semibold">Get the app now</h2>
          <p className="mt-3 text-white/90 max-w-md">
            Manage subscriptions, track deliveries & enjoy exclusive offers.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a className="px-5 py-3 bg-white text-emerald-700 rounded-xl shadow hover:shadow-xl transition hover:-translate-y-1">
              Play Store
            </a>
            <a className="px-5 py-3 border border-white/40 rounded-xl hover:bg-white/10 transition hover:-translate-y-1">
              App Store
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <img src="/images/download.jpeg" className="w-64 sm:w-80 md:w-96 shadow-xl rounded-2xl" />
        </div>

      </div>
    </section>
  );
}
