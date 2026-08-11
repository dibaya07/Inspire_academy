import { siteData } from '@/config/siteData'
import { MessageCircleMore, MessageSquare } from 'lucide-react'
import React from 'react'

export default function CTAButton() {
  return (
    <div className="hidden sm:flex items-center gap-3">
            <a
              href={siteData.contact.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              title="Join Parent & Student WhatsApp Group"
            >
              <MessageCircleMore className="w-3.5 h-3.5 text-emerald-600" />
              <span>Join WhatsApp</span>
            </a>
          </div>
  )
}
