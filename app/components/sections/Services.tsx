"use client";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "MVP Development",
    tagline: "Zero to One, Accelerated.",
    description: "For founders who need to validate a hypothesis without spending six months in development. We build the core value proposition into a polished, scalable product.",
    features: [
      "Rapid Prototyping & UX Mapping",
      "Core Feature Set Implementation",
      "Scalable Database Architecture",
      "Deployment-ready Production Build",
    ],
  },
  {
    number: "02",
    title: "Custom Business Dashboards",
    tagline: "Operational Clarity, Automated.",
    description: "Replace fragmented spreadsheets and manual workflows with a centralized command center. We build secure, data-driven portals that give you real-time visibility.",
    features: [
      "Custom Data Visualization & Analytics",
      "Role-Based Access Control (RBAC)",
      "Complex Workflow Automation",
      "Enterprise-grade Security Audits",
    ],
  },
  {
    number: "03",
    title: "API & Third-Party Integration",
    tagline: "Seamless Connectivity, Securely.",
    description: "Your software should talk to each other. We bridge the gap between your platforms, payment gateways, and data streams with robust, secure API integrations.",
    features: [
      "Custom API Development (REST/GraphQL)",
      "Payment Gateway Integration (Stripe/PayPal)",
      "Third-Party SaaS Syncing",
      "Webhook & Event-Driven Architecture",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-dark relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-accent-platinum tracking-tight">
            What We Do <span className="text-accent-slate/50 text-2xl md:text-3xl not-italic font-sans uppercase tracking-widest ml-2 md:ml-6">Services</span>
          </h2>
          <p className="mt-6 text-accent-slate max-w-2xl mx-auto md:mx-0 text-lg md:text-xl leading-relaxed">
            Engineering solutions that scale with your ambition—from MVP to enterprise infrastructure.
          </p>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-none w-16 md:w-24 lg:w-32 flex items-center">
                <span className="text-4xl md:text-5xl lg:text-6xl font-light text-accent-slate font-sans opacity-60">
                  {service.number}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-accent-platinum mb-4 hover:text-white transition-colors cursor-default">
                  {service.title}
                </h3>
                <p className="text-accent-gold text-xs font-bold uppercase tracking-[0.2em] mb-4 md:mb-6">
                  {service.tagline}
                </p>
                <p className="text-accent-slate text-base md:text-lg leading-relaxed mb-6 md:mb-10 font-light max-w-2xl">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center text-sm text-accent-platinum/90 gap-3 border-l-2 border-accent-slate/40 pl-3 py-1.5 hover:border-accent-gold/60 hover:text-accent-platinum transition-all group cursor-default">
                      <span className="flex-none w-1 h-1 rounded-full bg-accent-gold/80 group-hover:scale-150 transition-transform" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
