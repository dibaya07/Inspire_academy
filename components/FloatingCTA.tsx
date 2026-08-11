'use client';

import React, { useState, useEffect } from 'react';
import { siteData } from '@/config/siteData';
import {
  Phone,
  MessageSquare,
  ArrowUp,
  Sparkles,
  X,
  MessageCircle
} from 'lucide-react';


export function FloatingCTA() {
  const { contact } = siteData;
  const [showBackToTop, setShowBackToTop] = useState(false);
  // const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Action Buttons Container */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Tooltip Notification Badge */}
        {/* {showTooltip && (
          <div className="bg-maroon-900 text-white p-3 rounded-2xl shadow-xl border border-maroon-800 text-xs font-semibold max-w-[210px] animate-bounce relative group hidden sm:block">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-maroon-900 flex items-center justify-center font-bold text-[10px] shadow-sm"
            >
              ×
            </button>
            <p className="leading-tight text-amber-300 font-bold">💬 Need Admission Advice?</p>
            <p className="text-[11px] text-gray-200 mt-0.5">Chat directly with Founder Aakash Sir on WhatsApp!</p>
          </div>
        )} */}

        {/* Sticky WhatsApp Chat Floating Button */}
        <a
          href={contact.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 group relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white animate-ping" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white" />
        </a>

        {/* Sticky Call Floating Button */}
        <a
          href={contact.phoneCallable}
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-maroon-800 hover:bg-maroon-900 text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95"
          aria-label="Call Admissions Desk"
        >
          <Phone className="w-6 h-6 text-amber-300" />
        </a>

        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 flex items-center justify-center shadow-md transition-all duration-200 transform hover:scale-110"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

      </div>
    </>
  );
}
