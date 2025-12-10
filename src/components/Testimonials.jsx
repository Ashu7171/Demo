import React from "react";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const reviews = [
  { name: "Asha K.", text: "Excellent quality and on-time delivery. Highly recommend!", rating: 5 },
  { name: "Rohit S.", text: "Fresh milk every morning. App is easy to use.", rating: 5 },
  { name: "Meera P.", text: "Good variety and friendly delivery team.", rating: 4 }
];

export default function Testimonials() {
  const prefersReduced = usePrefersReducedMotion();
  return (
    <section id="testimonials" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold">What our customers say</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              {...(!prefersReduced ? { initial: { opacity: 0, y: 6 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: i * 0.06 } } : {})}
              className="p-6 bg-white rounded-lg border border-slate-100 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm text-slate-500">{Array.from({ length: r.rating }).map((_, idx) => (
                    <span key={idx} aria-hidden className="text-amber-400">★</span>
                  ))}</div>
                </div>
              </div>

              <p className="mt-4 text-slate-600">“{r.text}”</p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
