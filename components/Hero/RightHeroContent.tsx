import { siteData } from '@/config/siteData'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export default function RightHeroContent() {
  return (
     <div className="lg:col-span-5 relative">
            
            {/* Main Visual Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Gradient Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-maroon-700 to-amber-600 rounded-3xl blur-sm opacity-30"
              ></div>
              
              <div className="relative rounded-2xl bg-white overflow-hidden shadow-xl border border-maroon-100 p-2 sm:p-3  ">
                     <Image 
                      src={'/sir.jpeg'}
                       alt={siteData.founder.name}
                      width={320}
                      height={300}
                      priority
                      className='rounded-2xl mx-auto'
                    />

                {/* Institute Tag Banner inside card */}
                <div className="p-3 bg-maroon-50/80 rounded-xl mt-2 border border-maroon-100 flex items-center justify-between ">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-maroon-700 text-white flex items-center justify-center font-bold text-xs">
                      SF
                    </div>
                    <div>
                      <p className="text-xs font-bold text-maroon-950">{siteData.institute.name}</p>
                      <p className="text-[10px] text-maroon-800">Concept-Based Learning</p>
                    </div>
                  </div>
                  <a
                    href="#about"
                    className="text-xs font-bold text-maroon-800 hover:text-maroon-900 underline flex items-center gap-0.5"
                  >
                    Story <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Small Floating Logo Badge */}
              {/* <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white p-2 sm:p-2.5 rounded-2xl shadow-lg border border-maroon-100 flex items-center gap-2.5 z-10 animate-pulse-glow">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-maroon-50 shrink-0">
                  <Image
                    src={siteData.institute.logoUrl}
                    alt="Logo Badge"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="pr-2">
                  <p className="text-[10px] uppercase font-bold text-maroon-700 tracking-wider">Top Rated</p>
                  <p className="text-xs font-bold text-gray-900">Coaching Institute</p>
                </div>
              </div> */}

              {/* Small Floating Founder Credential Badge */}
              {/* <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white p-3 rounded-2xl shadow-lg border border-maroon-100 flex items-center gap-3 z-10 max-w-[220px]">
                <div className="p-2 bg-amber-50 rounded-xl text-amber-700 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Aakash Singh</p>
                  <p className="text-[10px] text-gray-600 font-medium">M.Sc. Gold Medalist</p>
                </div>
              </div> */}

            </div>

          </div>
  )
}
