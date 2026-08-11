'use client';

import React, { useState, useEffect, useRef } from 'react';
import { siteData } from '@/config/siteData';
import {
  Award,
  Users,
  GraduationCap,
  TrendingUp,
  Star,
  Home
} from 'lucide-react';



 const statItems = [
    {
      id: 'exp',
      title: siteData.statistics.yearsExperience.label,
      value: siteData.statistics.yearsExperience.value,
      suffix: siteData.statistics.yearsExperience.suffix,
      icon: Award,
      badge: 'Dedicated Teaching'
    },
    {
      id: 'foundation',
      title: siteData.statistics.estYearCount.label,
      value: siteData.statistics.estYearCount.value,
      suffix: siteData.statistics.estYearCount.suffix,
      icon: GraduationCap,
      badge: 'Est. 2012'
    },
    {
      id: 'students',
      title: siteData.statistics.studentsTaught.label,
      value: siteData.statistics.studentsTaught.value,
      suffix: siteData.statistics.studentsTaught.suffix,
      icon: Users,
      badge: 'Successful Alumni'
    },
    {
      id: 'success',
      title: siteData.statistics.successRate.label,
      value: siteData.statistics.successRate.value,
      suffix: siteData.statistics.successRate.suffix,
      icon: TrendingUp,
      badge: 'Proven Board Results'
    }
  ];

// interface CounterProps {
//   end: number;
//   duration?: number;
//   suffix?: string;
// }



// function AnimatedCounter({ end, duration = 2000, suffix = '' }: CounterProps) {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef<HTMLSpanElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (ref.current) {
//       observer.observe(ref.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (!isVisible) return;

//     let startTimestamp: number | null = null;
//     const step = (timestamp: number) => {
//       if (!startTimestamp) startTimestamp = timestamp;
//       const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
//       // Easing out quadratic function
//       const easeOut = 1 - Math.pow(1 - progress, 3);
//       setCount(Math.floor(easeOut * end));

//       if (progress < 1) {
//         window.requestAnimationFrame(step);
//       } else {
//         setCount(end);
//       }
//     };

//     window.requestAnimationFrame(step);
//   }, [isVisible, end, duration]);

//   return (
//     <span ref={ref} className="tabular-nums">
//       {count.toLocaleString()}
//       {suffix}
//     </span>
//   );
// }

export function InstituteStats() {

  return (
    <section className="py-14 bg-gradient-to-br from-maroon-900 via-maroon-950 to-maroon-900 text-white relative overflow-hidden">
      {/* Background Glow Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">
            Track Record of Academic Excellence
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Numbers That Reflect Our Commitment & Quality
          </h2>
        </div>

        {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"> */}
        <div className="flex  flex-wrap lg:flex-nowrap justify-center flex-row gap-2 sm:gap-8 ">
          {statItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="py-4 px-2 sm:py-5 sm:px-5 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/50 hover:bg-white/10 transition-all text-center group w-[48%] sm:w-[25%] md:w-[20%] "
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 text-amber-300 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
                  {/* <AnimatedCounter end={item.value} suffix={item.suffix} /> */}
                  <span>{item.value} {item.suffix}</span>
                </div>
                <p className="text-xs text-gray-200 font-semibold leading-tight mb-2">
                  {item.title}
                </p>
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-maroon-800 text-maroon-200 uppercase tracking-wider">
                  {item.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
