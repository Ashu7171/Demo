import { motion } from "framer-motion";

const benefits = [
  { title: "Farm fresh", desc: "Direct from trusted farms." },
  { title: "Quality checked", desc: "Strict testing for every batch." },
  { title: "Flexible subs", desc: "Pause or cancel anytime." },
  { title: "Early delivery", desc: "Delivered before 7 AM." }
];

export default function Benefits() {
  return (
    <section className="py-16 bg-emerald-50">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-3xl font-semibold text-slate-800">Why choose us</h2>
        <p className="text-slate-600 mt-2">Fresh, reliable & convenient.</p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="p-6 bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-2xl transition hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-emerald-700">{b.title}</h3>
              <p className="text-slate-600 text-sm mt-2">{b.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
