
import React, { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { AboutFounder } from "@/components/AboutFounder";
import { InstituteStats } from "@/components/InstituteStats";
import { FacultySection } from "@/components/FacultySection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/Footer/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";

export default function Home() {

  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-maroon-800 selection:text-white">
      <Header />
      <Hero />
      <AboutFounder />
      <InstituteStats />
      <FacultySection />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
