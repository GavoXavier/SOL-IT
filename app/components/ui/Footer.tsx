"use client";
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-dark-border pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="col-span-1 lg:col-span-2">
          <Link href="/" className="text-2xl font-serif italic tracking-tight text-accent-platinum mb-6 block hover:text-white transition-colors">
            SOL <span className="not-italic font-sans font-light tracking-tighter">IT</span>
          </Link>
          <p className="text-accent-slate max-w-sm leading-relaxed font-light mb-6">
            Engineering the digital infrastructure for tomorrow's leaders.
            Focused on precision, architectural integrity, and an uncompromising commitment to velocity.
          </p>
          <div className="flex gap-3">
            <Link href="#" aria-label="GitHub" className="p-2.5 rounded-full bg-dark-surface border border-dark-border text-accent-slate hover:text-accent-platinum hover:border-accent-platinum transition-all hover:scale-110">
              <Github className="w-4 h-4" />
            </Link>
            <Link href="#" aria-label="Twitter" className="p-2.5 rounded-full bg-dark-surface border border-dark-border text-accent-slate hover:text-accent-platinum hover:border-accent-platinum transition-all hover:scale-110">
              <Twitter className="w-4 h-4" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="p-2.5 rounded-full bg-dark-surface border border-dark-border text-accent-slate hover:text-accent-platinum hover:border-accent-platinum transition-all hover:scale-110">
              <Linkedin className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-accent-platinum font-medium text-sm uppercase tracking-widest mb-4">Studio</h4>
          <Link href="/" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">Home</Link>
          <Link href="#services" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">Services</Link>
          <Link href="#process" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">Process</Link>
          <Link href="/contact" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">Contact</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-accent-platinum font-medium text-sm uppercase tracking-widest mb-4">Contact</h4>
          <div className="flex items-start gap-3 text-accent-slate text-sm font-light">
            <MapPin className="w-4 h-4 mt-0.5 flex-none text-accent-gold" />
            <span>123 Tech Boulevard<br />San Francisco, CA 94107</span>
          </div>
          <div className="flex items-center gap-3 text-accent-slate text-sm font-light">
            <Mail className="w-4 h-4 flex-none text-accent-gold" />
            <a href="mailto:hello@solit.com" className="hover:text-accent-platinum transition-colors">hello@solit.com</a>
          </div>
          <div className="flex items-center gap-3 text-accent-slate text-sm font-light">
            <Phone className="w-4 h-4 flex-none text-accent-gold" />
            <a href="tel:+14155550123" className="hover:text-accent-platinum transition-colors">+1 (415) 555-0123</a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-accent-platinum font-medium text-sm uppercase tracking-widest mb-4">Services</h4>
          <Link href="#services" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">MVP Development</Link>
          <Link href="#services" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">Custom Dashboards</Link>
          <Link href="#services" className="text-accent-slate hover:text-accent-platinum transition-colors text-sm font-light">API Integration</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-dark-border flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-accent-slate text-[10px] uppercase tracking-widest">
          &copy; {new Date().getFullYear()} SOL IT. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="text-accent-slate text-[10px] uppercase tracking-widest hover:text-accent-platinum transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-accent-slate text-[10px] uppercase tracking-widest hover:text-accent-platinum transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
