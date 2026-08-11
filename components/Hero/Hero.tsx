'use client';

import React from 'react';
import Image from 'next/image';
import { siteData } from '@/config/siteData';
import {
  Phone,
  MessageSquare,
  Award,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Home,
  BookOpen
} from 'lucide-react';
import LeftHeroContent from './LeftHeroContent';
import RightHeroContent from './RightHeroContent';

// interface HeroProps {
//   onOpenEnquiry: (prefillSubject?: string) => void;
// }

export function Hero() {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-maroon-50/50 via-white to-white py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden border-b border-gray-100">
      {/* Decorative Subtle Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-maroon-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
         <LeftHeroContent/>

          {/* Right Hero Visual Cards & Floating Badges */}
        <RightHeroContent/>

        </div>
      </div>
    </section>
  );
}
