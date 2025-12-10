// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Benefits from "./components/Benefits";
import ProductCategories from "./components/ProductCategories";
import Testimonials from "./components/Testimonials";
import DownloadApp from "./components/DownloadApp";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans text-slate-900 antialiased">
      {/* Accessibility: skip link */}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white p-2 rounded shadow">
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="overflow-x-hidden">
        <Hero />
        <HowItWorks />
        <Benefits />
        <ProductCategories />
        <Testimonials />
        <DownloadApp />
      </main>

      <Footer />
    </div>
  );
}
