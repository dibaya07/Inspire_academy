import { siteData } from '@/config/siteData'
import { ChevronRight, MessageSquare, X } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export default function MobileMenu({navLinks, setMobileMenuOpen,mobileMenuOpen} : any) {
  return (
     <div
            className="lg:hidden"
          >
            <div
              className="bg-black/60 left-0 right-0 bottom-0 top-0 z-40 fixed"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="z-50 bg-white fixed h-screen right-0 top-0 left-5 sm:left-50 py-5 px-4">
              <div className="flex items-center justify-between gap-2">
               <div className="flex gap-1 items-center">
                 <div className="relative w-6 h-6 rounded-xl overflow-hidden border-2 border-maroon-700/20 bg-maroon-50 flex items-center justify-center ">
                  <Image
                    src={'/logo.png'}
                    alt={siteData.institute.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                  </div>
                <span className="font-bold text-sm tracking-tight text-gray-900 ">
                  {siteData.institute.name}
                </span>
               </div>

                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className=" rounded-lg text-gray-700 hover:text-maroon-700 hover:bg-maroon-50 focus:outline-none"
                  aria-label="Toggle Navigation Menu"
                >
                  {mobileMenuOpen && <X className="w-6 h-6" />}
                </button>
              </div>
              <nav className="flex flex-wrap items-center justify-between gap-2 py-8" >
                {navLinks.map((link : any)  => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-lg text-xs font-medium text-gray-800 hover:bg-maroon-50 hover:text-maroon-800 border border-gray-100 w-[48%]"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                ))}
              </nav>

              <div className="pt-2 border-t border-gray-100 grid grid-cols-1 gap-2">
                <a
                  href={siteData.contact.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center text-sm rounded-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Join WhatsApp Group
                </a>
              </div>
            </aside>
          </div>
  )
}
