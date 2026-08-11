// import Home from '@/app/page'
import { siteData } from '@/config/siteData'
import { Award, CheckCircle2, Home, MessageSquare, Phone } from 'lucide-react'
import React from 'react'

export default function LeftHeroContent() {
  return (
     <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maroon-100/80 border border-maroon-200 text-maroon-900 text-[10px] sm:text-xs font-semibold shadow-xs">
              <Award className="w-4 h-4 text-maroon-700 shrink-0" />
              <span>{siteData.institute.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-maroon-600" />
              <span className="text-maroon-800 font-bold">Est. {siteData.institute.estYear}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-[1.15]">
              <span className="text-maroon-800">{siteData.institute.name}</span>
              <span className="block text-xl sm:text-2xl md:text-3xl font-bold text-gray-700 mt-2 font-sans">
                Founded & Headed by <span className="text-maroon-900 underline decoration-maroon-300 decoration-2">{siteData.founder.name}</span>
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {siteData.institute.subTagline}
            </p>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
              {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-maroon-700" />
                Small Batches (Max 15-20)
              </span> */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-maroon-700" />
                Classes 6th to 12th
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold">
                <Home className="w-3.5 h-3.5 text-maroon-700" />
                1-on-1 Home Tuition Facility
              </span>
              {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-100 text-gray-800 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-maroon-700" />
                2 Campuses in Delhi NCR
              </span> */}
            </div>

            {/* Call To Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href={siteData.contact.phoneCallable}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <Phone className="w-5 h-5 text-amber-300" />
                <span>Call Now: {siteData.contact.primaryPhone}</span>
              </a>

              <a
                href={siteData.contact.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Join WhatsApp Group</span>
              </a>

              {/* <button
                onClick={() => onOpenEnquiry()}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-maroon-900 border-2 border-maroon-700 font-bold text-sm sm:text-base shadow-xs hover:shadow transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-maroon-700" />
                <span>Book Free Demo Class</span>
              </button> */}
            </div>

            {/* Key Quick Stats Pills */}
            <div className="pt-6 border-t border-gray-100 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white p-3 rounded-xl border border-gray-100 text-center shadow-2xs">
                <p className="text-xl sm:text-2xl font-black text-maroon-800">14+</p>
                <p className="text-[11px] sm:text-xs text-gray-500 font-medium">Years Exp.</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 text-center shadow-2xs">
                <p className="text-xl sm:text-2xl font-black text-maroon-800">5,200+</p>
                <p className="text-[11px] sm:text-xs text-gray-500 font-medium">Students Taught</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 text-center shadow-2xs">
                <p className="text-xl sm:text-2xl font-black text-maroon-800">98.6%</p>
                <p className="text-[11px] sm:text-xs text-gray-500 font-medium">Success Rate</p>
              </div>
            </div>

          </div>
  )
}
