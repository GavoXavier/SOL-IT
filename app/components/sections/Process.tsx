"use client";
import { motion } from "framer-motion";
import { Code, Layout, Rocket } from "lucide-react";

const steps = [
  {
    icon: Code,
    title: "Discovery & Architecture",
    description: "We don't just code; we strategize. We map the user journey and define a lean technical architecture to ensure scalability from day one.",
  },
  {
    icon: Layout,
    title: "Agile Development",
    description: "Rapid sprints, continuous feedback. We build in modular increments, ensuring you see progress in real-time and can pivot without friction.",
  },
  {
    icon: Rocket,
    title: "Seamless Cloud Deployment",
    description: "Hardened, optimized, and live. We handle the DevOps, deploying to edge-ready infrastructure for global performance.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 bg-dark relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-accent-platinum tracking-tight mb-6"
          >
            Our Approach
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-accent-slate max-w-2xl mx-auto text-lg leading-relaxed"
          >
            A linear path from ideation to production. We prioritize precision, strategy, and velocity.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="absolute -left-4 top-10 w-8 h-px bg-dark-border group-hover:bg-accent-platinum transition-colors md:block hidden" />
              <div className="absolute -right-4 top-10 w-8 h-px bg-dark-border group-hover:bg-accent-platinum transition-colors md:block hidden" />

              <div className="mb-8 inline-flex p-3 rounded-full bg-dark-surface border border-dark-border group-hover:border-accent-gold/50 transition-all">
                <step.icon className="w-6 h-6 text-accent-platinum group-hover:text-accent-gold transition-colors" />
              </div>

              <h3 className="text-xl md:text-2xl font-serif italic text-accent-platinum mb-4 group-hover:text-white transition-colors">
                {step.title}
              </h3>
              <p className="text-accent-slate leading-relaxed font-light">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
