"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark/90 backdrop-blur-lg border-b border-dark-border/50" : "bg-dark/70 backdrop-blur-xl border-b border-dark-border/30"}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif italic tracking-tight text-accent-platinum hover:text-white transition-colors">
          SOL <span className="not-italic font-sans font-light tracking-tighter">IT</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-widest font-medium text-accent-slate hover:text-accent-platinum transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-accent-platinum transition-all group-hover:w-full" />
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-accent-platinum text-dark text-xs font-bold uppercase tracking-widest hover:bg-white hover:shadow-[0_0_15px_rgba(229,229,229,0.3)] transition-all"
          >
            Let's Talk
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-accent-platinum hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 right-0 bg-dark border-b border-dark-border transition-all duration-300 overflow-hidden ${isOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm uppercase tracking-widest font-medium text-accent-slate hover:text-accent-platinum py-2 border-b border-dark-border/50 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full py-3 text-center rounded-lg bg-accent-platinum text-dark font-bold uppercase tracking-widest"
          >
            Let's Talk
          </Link>
        </div>
      </div>
    </nav>
  );
}
