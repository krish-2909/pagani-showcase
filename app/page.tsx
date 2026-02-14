"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import { carData } from "@/data/carData";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen text-white overflow-x-hidden selection:bg-pagani-gold selection:text-black">
      <Navbar />

      {/* SCROLL CONTAINER (500vh) */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* BACKGROUND CANVAS */}
          <div className="absolute inset-0 z-0">
            <ZondaScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={carData.totalFrames}
              imageFolderPath={carData.imagesPath}
            />
          </div>

          {/* HUD OVERLAY */}
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* ADDITIONAL CONTENT SECTIONS */}
      <div className="relative z-20 bg-pagani-black border-t border-white/10">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}

// Sub-components to keep everything in one file as per "STRICT" order interpretation 
// (or rather to avoid creating files not requested in the strict list)

function SpecsGrid() {
  const specs = [
    { label: "Engine V12", value: "6.0L" },
    { label: "Power", value: "730 HP" },
    { label: "Torque", value: "1000 Nm" },
    { label: "Weight", value: "1350 kg" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h3 className="font-orbitron text-2xl md:text-4xl uppercase mb-12 text-center text-pagani-gold">
        Technical Specifications
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {specs.map((spec) => (
          <div key={spec.label} className="flex flex-col items-center text-center p-8 border border-white/10 hover:border-pagani-gold/50 transition-colors duration-300">
            <span className="text-gray-400 font-rajdhani uppercase tracking-widest text-sm mb-2">{spec.label}</span>
            <span className="font-orbitron text-3xl font-bold">{spec.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { title: "Active Aero", desc: "Four independent flaps optimized for maximum downforce." },
    { title: "Carbo-Titanium", desc: "Monocoque chassis combining strength and lightness." },
    { title: "Interior", desc: "A symphony of aluminum, leather, and visible carbon fiber." },
  ];

  return (
    <section className="py-24 bg-[#151515]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-1 bg-pagani-gold mb-6" />
              <h4 className="font-orbitron text-xl uppercase">{f.title}</h4>
              <p className="font-rajdhani text-gray-400 leading-relaxed text-lg">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 bg-black text-center">
      <h2 className="font-orbitron text-2xl uppercase tracking-widest mb-4">Pagani Automobili</h2>
      <p className="font-rajdhani text-gray-500 text-sm">
        © {new Date().getFullYear()} Pagani. All rights reserved. unofficial showcase.
      </p>
    </footer>
  );
}
