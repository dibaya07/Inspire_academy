import { siteData } from '@/config/siteData'
import { MessageSquare, Share2, Sparkles } from 'lucide-react'
import React from 'react'

export default function CTABtns() {
  return (
    <div className="flex flex-col flex-wrap md:flex-nowrap sm:flex-row gap-4 mb-12 ">
          
          {/* WhatsApp Direct Message Button */}
          <a
            href={siteData.contact.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition-all flex items-center gap-4 group sm:w-[48%] md:w-[33%]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] uppercase font-bold text-emerald-200 tracking-wider">Instant Chat</p>
              <h3 className="text-sm font-bold text-white group-hover:underline">WhatsApp Message</h3>
            </div>
          </a>

          {/* WhatsApp Group Button */}
          <a
            href={siteData.contact.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-md hover:shadow-lg transition-all flex items-center gap-4 group sm:w-[48%] md:w-[33%]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Share2 className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] uppercase font-bold text-emerald-200 tracking-wider">Parents & Students</p>
              <h3 className="text-sm font-bold text-white group-hover:underline">Join WhatsApp Group</h3>
            </div>
          </a>

          {/* WhatsApp Channel Button */}
          <a
            href={siteData.contact.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white shadow-md hover:shadow-lg transition-all flex items-center gap-4 group sm:w-[48%] md:w-[33%]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] uppercase font-bold text-emerald-200 tracking-wider">Official Updates</p>
              <h3 className="text-sm font-bold text-white group-hover:underline">Join WhatsApp Channel</h3>
            </div>
          </a>

          {/* Direct Phone Call Button */}
          {/* <a
            href={contact.phoneCallable}
            className="p-5 rounded-2xl bg-maroon-800 hover:bg-maroon-900 text-white shadow-md hover:shadow-lg transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] uppercase font-bold text-maroon-200 tracking-wider">Admission Helpline</p>
              <h3 className="text-sm font-bold text-white group-hover:underline">{contact.primaryPhone}</h3>
            </div>
          </a> */}

        </div>
  )
}
