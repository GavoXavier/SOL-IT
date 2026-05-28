"use client";
import Navbar from "./components/ui/Navbar";
import LoadingScreen from "./components/ui/LoadingScreen";
import Footer from "./components/ui/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import ContactCTA from "./components/sections/ContactCTA";

export default function Home() {
  return (
    <main className="bg-dark min-h-screen text-white selection:bg-accent-blue selection:text-white">
      <LoadingScreen />
      <Navbar />

      <Hero />
      <Services />
      <Process />
      <ContactCTA />

      <Footer />
    </main>
  );
}
