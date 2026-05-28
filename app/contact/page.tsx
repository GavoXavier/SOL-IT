"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2, Mail, CheckCircle } from "lucide-react";
import Link from "next/link";

interface FormState {
  name: string;
  email: string;
  company: string;
  scope: string;
  challenge: string;
  timeline: string;
  budget: string;
  techConstraints: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    scope: "",
    challenge: "",
    timeline: "",
    budget: "",
    techConstraints: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.challenge.trim()) newErrors.challenge = "Please describe your challenge";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      name: "",
      email: "",
      company: "",
      scope: "",
      challenge: "",
      timeline: "",
      budget: "",
      techConstraints: "",
    });
  };

  return (
    <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        {!isSuccess ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-serif italic text-accent-platinum tracking-tight mb-6">
                Let's Build <span className="text-accent-gold">Something.</span>
              </h1>
              <p className="text-accent-slate text-lg leading-relaxed">
                Ready to build something that actually works? Tell us about your project.
                Skip the sales pitch—we'll get back to you with a lean execution plan.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-dark-surface/50 border border-dark-border rounded-2xl p-6 md:p-8 backdrop-blur-sm"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-accent-platinum ml-1">
                      Name <span className="text-accent-gold">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-lg bg-dark border ${
                        errors.name ? "border-red-500/50 focus:border-red-500" : "border-dark-border focus:border-accent-platinum"
                      } text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all`}
                    />
                    {errors.name && <p className="text-xs text-red-500 ml-1">{errors.name}</p>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-sm font-medium text-accent-platinum ml-1">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Startup Inc"
                      className="w-full px-4 py-3 rounded-lg bg-dark border border-dark-border focus:border-accent-platinum text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-accent-platinum ml-1">
                    Email <span className="text-accent-gold">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent-slate/60" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-lg bg-dark ${
                        errors.email ? "border-red-500/50 focus:border-red-500" : "border-dark-border focus:border-accent-platinum"
                      } text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 ml-1">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="scope" className="text-sm font-medium text-accent-platinum ml-1">
                      Project Scope
                    </label>
                    <select
                      id="scope"
                      name="scope"
                      value={formData.scope}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-dark border border-dark-border focus:border-accent-platinum text-white focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="mvp">MVP Development</option>
                      <option value="dashboard">Custom Dashboard</option>
                      <option value="integration">API Integration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="timeline" className="text-sm font-medium text-accent-platinum ml-1">
                      Desired Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-dark border border-dark-border focus:border-accent-platinum text-white focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      <option value="asap">ASAP</option>
                      <option value="1-3">1-3 Months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="challenge" className="text-sm font-medium text-accent-platinum ml-1">
                    The Challenge <span className="text-accent-gold">*</span>
                  </label>
                  <textarea
                    id="challenge"
                    name="challenge"
                    rows={4}
                    value={formData.challenge}
                    onChange={handleChange}
                    placeholder="What problem are we solving? Tell us about your goals..."
                    className={`w-full px-4 py-3 rounded-lg bg-dark border ${
                      errors.challenge ? "border-red-500/50 focus:border-red-500" : "border-dark-border focus:border-accent-platinum"
                    } text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all resize-none`}
                  />
                  {errors.challenge && <p className="text-xs text-red-500 ml-1">{errors.challenge}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-sm font-medium text-accent-platinum ml-1">
                      Budget Range
                    </label>
                    <input
                      id="budget"
                      name="budget"
                      type="text"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="$10k - $50k (optional)"
                      className="w-full px-4 py-3 rounded-lg bg-dark border border-dark-border focus:border-accent-platinum text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="techConstraints" className="text-sm font-medium text-accent-platinum ml-1">
                      Tech Constraints
                    </label>
                    <input
                      id="techConstraints"
                      name="techConstraints"
                      type="text"
                      value={formData.techConstraints}
                      onChange={handleChange}
                      placeholder="Existing systems to integrate..."
                      className="w-full px-4 py-3 rounded-lg bg-dark border border-dark-border focus:border-accent-platinum text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent-platinum/30 transition-all"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-4 rounded-lg bg-accent-platinum text-dark font-bold text-lg transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(229,229,229,0.3)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Project Brief"
                  )}
                </motion.button>
              </form>
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif italic text-accent-platinum mb-6">
              Message Sent!
            </h2>
            <p className="text-accent-slate text-lg max-w-lg mx-auto mb-8">
              Thanks for reaching out. We'll review your project brief and get back to you within 24 hours with a lean execution plan.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 text-accent-platinum hover:text-white transition-colors">
              <span className="w-5 h-5">←</span> Back to Home
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
