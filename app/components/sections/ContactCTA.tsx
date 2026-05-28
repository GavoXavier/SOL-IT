"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-32 px-6 bg-dark relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-accent-gold text-xs font-bold uppercase tracking-[0.3em] mb-6">
            Ready to Start
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif italic text-accent-platinum tracking-tight mb-8 leading-[0.9]">
            Let's Build <span className="text-accent-slate">Something.</span>
          </h2>
          <p className="text-accent-slate text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light mb-12">
            Skip the sales pitch. Tell us about your project and we'll get back to you with a lean execution plan within 24 hours.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-accent-platinum text-dark font-bold text-sm uppercase tracking-widest hover:bg-white hover:shadow-[0_0_25px_rgba(229,229,229,0.3)] transition-all"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-slate/5 to-transparent -z-1" />
    </section>
  );
}
