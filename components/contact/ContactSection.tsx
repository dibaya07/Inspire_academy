'use client';

import React, { useState } from 'react';
import { siteData } from '@/config/siteData';
import CTABtns from './CTABtns';
import GoogleMap from './GoogleMap';
import ContactForm from './ContactForm';
import Header from './Header';


export function ContactSection() {
  const { branches } = siteData;
  const [activeBranchMap, setActiveBranchMap] = useState<string>(branches[0].id);

  // Form State
  const [formData, setFormData] = useState({
    parentOrStudentName: '',
    phone: '',
    // email: '',
    // studentClass: 'Class 10th Board',
    // interestedCourse: 'Board Preparation & Excellence Program',
    // preferredBranchOrHome: 'Sector 14 Main Campus',
    message: ''
  });

  

  const handleSubmit = (e : React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.parentOrStudentName || !formData.phone) return;

  };

  const currentMapBranch = branches.find(b => b.id === activeBranchMap) || branches[0];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
       <Header/>

        {/* Quick Action WhatsApp & Call Buttons Row */}
       <CTABtns/>

        {/* Main Grid: Contact Info & Form vs Google Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Form & Admission Enquiry */}
         <ContactForm formData={formData} handleSubmit={handleSubmit} setFormData={setFormData}/>

          {/* Right Column: Interactive Google Maps Tabbed Viewer & Campus Facilities */}
        <GoogleMap currentMapBranch={currentMapBranch} activeBranchMap={activeBranchMap} setActiveBranchMap={setActiveBranchMap}/>

        </div>

      </div>
    </section>
  );
}
