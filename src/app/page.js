"use client";
import { useEffect } from "react";
import { useRef } from "react";   
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RecipeGrid from "../components/RecipeGrid";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";


gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    gsap.utils.toArray(".fade-up").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
      });
    });
  }, []);

  return (
     <main className="min-h-screen font-sans bg-linear-to-b from-green-50 to-white">
      <Navbar />
      <Hero />
      <RecipeGrid />
      <AboutSection />
      <Footer />
    </main>
  );
}
