"use client";

import React from "react";
import Image from "next/image";
import { siteData } from "@/config/siteData";
import { GraduationCap, Target, Compass, CheckCircle2 } from "lucide-react";

export function AboutFounder() {
  const { founder, institute } = siteData;

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 border border-maroon-100 text-maroon-800 text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-4 h-4 text-maroon-700" />
            <span>Leadership & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            Meet the Founder:{" "}
            <span className="text-maroon-800">{founder.name}</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 font-normal">
            Building academic confidence through dedication, subject mastery,
            and personal care.
          </p>
        </div>

        {/* Founder Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Founder Image Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-maroon-100 bg-maroon-50 p-2">
                  <Image
                  src={"/sir.jpeg"}
                  alt={siteData.founder.name}
                  width={320}
                  height={300}
                  priority
                  className="rounded-2xl mx-auto"
                />

              </div>
            </div>
          </div>

          {/* Founder Bio & Story Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-maroon-700 uppercase tracking-wider bg-maroon-50 px-2.5 py-1 rounded-md">
                Established in {institute.estYear}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                A Journey Born Out of Passion for Teaching
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                {founder.bioShort}
              </p>
            </div>

            {/* Teaching Philosophy Callout Box */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-maroon-900 to-maroon-950 text-white shadow-md relative overflow-hidden">
              <div className="absolute top-2 right-2 text-maroon-800/30 text-8xl font-serif select-none pointer-events-none">
                “
              </div>
              <p className="text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">
                Teaching Philosophy
              </p>
              <blockquote className="text-sm sm:text-base italic font-serif leading-relaxed text-gray-100 relative z-10">
                &ldquo;{founder.teachingPhilosophy}&rdquo;
              </blockquote>
              <p className="text-xs font-semibold text-gray-300 mt-3 text-right">
                — {founder.name}, Founder
              </p>
            </div>

            {/* Journey Story Paragraph */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {founder.journeyStory}
            </p>

            {/* Core Goals List */}
            <div className="pt-2">
              <h4 className="text-sm font-bold uppercase text-gray-900 tracking-wider mb-3">
                Core Academic Commitments:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {founder.coreGoals.map((goal, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-maroon-700 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800">
                      {goal}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Mission Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-maroon-50/50 border border-maroon-100 hover:border-maroon-300 transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-maroon-700 text-white flex items-center justify-center mb-4 shadow-sm">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Our Mission
            </h3>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {founder.mission}
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-amber-50/40 border border-amber-200/60 hover:border-amber-300 transition-all shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-700 text-white flex items-center justify-center mb-4 shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {founder.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
