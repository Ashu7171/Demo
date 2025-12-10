import { motion } from "framer-motion";

const steps = [
  { title: "Choose products", desc: "Select fresh items or subscribe." },
  { title: "Pick delivery", desc: "Choose delivery date & time." },
  { title: "Get fresh delivery", desc: "Delivered early morning daily." }
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-3xl font-semibold text-slate-800">How it works</h2>
        <p className="text-slate-600 mt-2">Simple steps for doorstep freshness.</p>

        <div className="mt-10 grid sm:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="p-6 bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded flex items-center justify-center font-bold">
                {i + 1}
              </div>
              <h3 className="mt-4 font-semibold text-slate-700">{s.title}</h3>
              <p className="text-slate-500 text-sm mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
