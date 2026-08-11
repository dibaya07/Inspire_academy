import { Phone } from 'lucide-react'
import React from 'react'

export default function Header() {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100/80 border border-maroon-200 text-maroon-800 text-xs font-bold uppercase tracking-wider mb-3">
               <Phone className="w-4 h-4 text-maroon-700" />
               <span>Connect & Visit Us</span>
             </div>
             <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
               Contact Inspire Academy
             </h2>
             <p className="mt-4 text-base sm:text-lg text-gray-600">
               Have questions about admissions, batch timings, or home tuition? Reach out directly to us.
             </p>
           </div>
  )
}
