"use client";
import { motion } from "framer-motion";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden px-6">
      <HeroScene />
      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif italic tracking-tight text-accent-platinum mb-8 leading-[0.95] md:leading-[0.9]">
            Ship Your Vision, <br />
            <span className="not-italic font-sans font-light tracking-tighter text-accent-slate">Faster.</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-accent-slate mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            We craft high-performance, lean web applications for the most ambitious founders.
            <span className="text-accent-platinum block mt-4 font-medium tracking-widest uppercase text-[10px]">Solve it. Scale it.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#services"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-full bg-accent-platinum text-dark font-bold text-sm transition-all hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]"
            >
              Explore Services
            </motion.a>
            <motion.a
              href="#process"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-full border border-dark-border text-accent-platinum font-medium text-sm transition-all hover:bg-accent-platinum hover:text-dark hover:border-transparent"
            >
              How We Work
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-dark -z-1" />
    </section>
  );
}
