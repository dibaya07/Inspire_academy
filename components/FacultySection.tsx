"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteData } from "@/config/siteData";
import {
  GraduationCap,
  MapPin,
  CheckCircle2,
  Quote,
} from "lucide-react";

export function FacultySection() {
  const { faculty, branches } = siteData;
  const [filterBranch, setFilterBranch] = useState<string>("all"); 

  // const filteredFaculty = filterBranch === 'all'
  //   ? faculty
  //   : filterBranch === 'hometuition'
  //   ? faculty.filter(f => f.homeTuitionAvailable)
  //   : faculty.filter(f => f.assignedBranch.toLowerCase().includes(filterBranch.toLowerCase()));

  return (
    <section
      id="faculty"
      className="py-16 sm:py-20 lg:py-24 bg-slate-50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100/80 border border-maroon-200 text-maroon-800 text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-4 h-4 text-maroon-700" />
            <span>Experienced Educators</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            Learn from Subject Experts & Passionate Mentors
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            Led by Founder Aakash Singh, our faculty members are highly
            qualified teachers dedicated to concept clarity.
          </p>
        </div>

        {/* Faculty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {faculty.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className=" py-2.5">
                   <Image
                    src={member.photo}
                    alt={siteData.founder.name}
                    // fill
                    width={200}
                    height={200}
                    priority
                    className="rounded-2xl mx-auto"
                  />
                </div>

                {/* Faculty Details Content */}
                <div className="p-6 flex flex-col gap-4">
                  {/* <div className="absolute bottom-3 left-3 right-3 text-white"> */}
                  <div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-xs text-maroon-700 font-semibold">
                      {member.title}
                    </p>
                  </div>

                  {/* Subjects List */}
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">
                      Teaching Subjects:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.subjects.map((sub, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-800 border border-gray-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-1.5">
                      Teaching Classes:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.subjects.map((sub, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-800 border border-gray-200"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quote Excerpt */}
                  <div className="p-3 bg-maroon-50/60 rounded-xl border border-maroon-100 text-xs text-maroon-900 italic font-serif leading-relaxed flex items-start gap-2">
                    <Quote className="w-4 h-4 text-maroon-700 shrink-0 mt-0.5" />
                    <span>&ldquo;{member.quote}&rdquo;</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-700">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Faculty
                </span>
                <span className="text-maroon-800 font-bold">
                  Inspire Academy
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Both Branches Coverage Summary */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-gray-200 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {branches.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-xl bg-maroon-50/40 border border-maroon-100 flex items-start gap-3"
            >
              <MapPin className="w-5 h-5 text-maroon-700 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 text-sm">{b.name}</h4>
                <p className="text-xs text-gray-600 mt-0.5">
                  {b.address}, {b.city}
                </p>
                {/* <p className="text-xs font-semibold text-maroon-800 mt-1">Direct Desk: {b.phone}</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
