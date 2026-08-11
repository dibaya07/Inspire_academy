import { siteData } from '@/config/siteData'
import Image from 'next/image'
import React from 'react'

export default function Logo_BrandIdentity() {
  return (
      <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-maroon-700 rounded-lg p-1"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-maroon-700/20 bg-maroon-50 flex items-center justify-center shrink-0 shadow-sm group-hover:border-maroon-700 transition-colors">
              <Image
                src={'/logo.png'}
                alt={siteData.institute.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div>
                <span className="font-bold text-lg sm:text-xl tracking-tight text-gray-900 group-hover:text-maroon-700 transition-colors">
                  {siteData.institute.name}
                </span>
              {/* <div className="flex flex-col justify-center items-start gap-0.5"> */}
                {/* <span className="hidden md:inline-flex items-center px-0.5  rounded text-[8px] font-semibold bg-maroon-50 text-maroon-800 border border-maroon-200">
                  Est. {siteData.institute.estYear}
                </span> */}
              {/* </div> */}
            </div>
          </a>
  )
}
