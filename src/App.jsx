import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import PartsShopSection from "./sections/PartsShopSection";
import ServicesSection from "./sections/ServicesSection";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <PartsShopSection />
        <ServicesSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
