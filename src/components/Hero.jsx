import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { delay, duration: 0.6, ease: "easeOut" }
  }
});

export default function Hero() {
  const reduce = usePrefersReducedMotion();

  return (
    <section className="bg-linear-to-r from-white to-emerald-50">
      <div className="max-w-6xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl font-bold text-slate-800"
            variants={fadeUp(0)}
          >
            Farm-fresh essentials delivered to your doorstep
          </motion.h1>

          <motion.p 
            className="mt-4 text-lg text-slate-600 max-w-xl"
            variants={fadeUp(0.1)}
          >
            Fresh milk, groceries and daily essentials from trusted local farms — delivered early morning.
          </motion.p>

          <motion.div 
            className="mt-6 flex flex-col sm:flex-row gap-4"
            variants={fadeUp(0.2)}
          >
            <a className="px-5 py-3 bg-emerald-600 text-white rounded-xl shadow hover:bg-emerald-700 transition hover:-translate-y-1">
              Play Store
            </a>

            <a className="px-5 py-3 bg-white border border-slate-300 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
              App Store
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img 
            src="/images/phone-mockup.jpeg"
            className="w-72 sm:w-96 rounded-2xl shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
