'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { siteData } from '@/config/siteData';
import QuickNavigation from './QuickNavigation';
import PrivacyPolicy from './PrivacyPolicy';

export function Footer() {
  const { institute, founder, branches } = siteData;
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  return (
    <footer className="bg-maroon-950 text-white pt-16 pb-8 border-t border-maroon-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-maroon-900">
          
          {/* Col 1 & 2: Institute Branding */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white p-1 border border-maroon-800 shrink-0">
                <Image
                  src={'/logo.png'}
                  alt={institute.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-black text-xl text-white tracking-tight">{institute.name}</h3>
                <p className="text-xs text-amber-300 font-semibold">Founder: {founder.name}</p>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
              {institute.subTagline}
            </p>
          </div>

          {/* Col 3: Quick Navigation */}
          <QuickNavigation/>

          {/* Col 4: Campus Branches */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Campus Branches</h4>
            <div className="space-y-3 text-xs text-gray-300">
              {branches.map((b) => (
                <div key={b.id} className="space-y-0.5">
                  <p className="font-bold text-white">{b.name}</p>
                  <p className="text-gray-400">{b.address}</p>
                  <p className="text-amber-300/80 font-semibold">{b.phone}</p>
                </div>
              ))}
            </div>
          </div>


        </div>

        {/* Minimal Copyright & Credits Footer Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            <p>© {new Date().getFullYear()} {institute.name}. All Rights Reserved.</p>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Founded & Managed by Akash singh. Dedicated to student growth & academic integrity.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setPrivacyModalOpen(true)}
              className="hover:text-white transition-colors underline"
            >
              Privacy Policy & Terms
            </button>
            <span className="text-gray-700">|</span>
            <a href={'https://dibaya.co.in'} target='_blank' className="text-gray-400 font-medium flex items-center gap-1 hover:underline">
              Developed by <span className="text-amber-300 font-bold">Dibya</span>
            </a>
          </div>
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {privacyModalOpen && (
        <PrivacyPolicy setPrivacyModalOpen={setPrivacyModalOpen}/>
      )}
    </footer>
  );
}
