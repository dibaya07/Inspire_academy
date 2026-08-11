// 'use client';

// import React, { useState } from 'react';
// import Image from 'next/image';
// import { siteData, GalleryItem } from '@/config/siteData';
// import {
//   Image as ImageIcon,
//   X,
//   Maximize2,
//   Sparkles,
//   MapPin,
//   Tag
// } from 'lucide-react';

// export function GallerySection() {
//   const { gallery } = siteData;
//   const [activeCategory, setActiveCategory] = useState<string>('all');
//   const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

//   const categories = [
//     { id: 'all', label: 'All Photos' },
//     { id: 'classrooms', label: 'Classrooms' },
//     { id: 'faculty', label: 'Faculty & Mentors' },
//     { id: 'events', label: 'Events & Functions' },
//     { id: 'achievements', label: 'Wall of Fame' },
//     { id: 'groups', label: 'Group Sessions' },
//   ];

//   const filteredItems = activeCategory === 'all'
//     ? gallery
//     : gallery.filter(item => item.category === activeCategory);

//   return (
//     <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-slate-50 relative">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-10">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-100/80 border border-maroon-200 text-maroon-800 text-xs font-bold uppercase tracking-wider mb-3">
//             <ImageIcon className="w-4 h-4 text-maroon-700" />
//             <span>Campus Life & Events</span>
//           </div>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
//             Institute Life & Academic Moments
//           </h2>
//           <p className="mt-4 text-base sm:text-lg text-gray-600">
//             A glimpse into our smart classrooms, interactive science sessions, award ceremonies, and student activities.
//           </p>
//         </div>

//         {/* Filter Categories */}
//         <div className="flex flex-wrap justify-center gap-2 mb-10">
//           {categories.map((cat) => (
//             <button
//               key={cat.id}
//               onClick={() => setActiveCategory(cat.id)}
//               className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
//                 activeCategory === cat.id
//                   ? 'bg-maroon-800 text-white shadow-sm'
//                   : 'bg-white hover:bg-maroon-50 text-gray-700 border border-gray-200'
//               }`}
//             >
//               {cat.label}
//             </button>
//           ))}
//         </div>

//         {/* Masonry Style Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredItems.map((item) => (
//             <div
//               key={item.id}
//               onClick={() => setActiveImage(item)}
//               className="group relative bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl border border-gray-200 transition-all duration-300 cursor-pointer"
//             >
//               <div className="relative aspect-4/3 w-full bg-gray-100 overflow-hidden">
//                 <Image
//                   src={item.imageUrl}
//                   alt={item.title}
//                   fill
//                   className="object-cover group-hover:scale-105 transition-transform duration-500"
//                   sizes="(max-width: 768px) 100vw, 400px"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

//                 {/* Top Badge */}
//                 <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
//                   <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-maroon-900/90 text-white backdrop-blur-xs">
//                     {item.categoryLabel}
//                   </span>
//                   <div className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-xs">
//                     <Maximize2 className="w-4 h-4" />
//                   </div>
//                 </div>

//                 {/* Bottom Caption Overlay */}
//                 <div className="absolute bottom-3 left-3 right-3 text-white z-10">
//                   <h3 className="font-bold text-base leading-snug group-hover:text-amber-200 transition-colors">
//                     {item.title}
//                   </h3>
//                   <p className="text-xs text-gray-200 line-clamp-1 mt-0.5">{item.description}</p>
//                   {item.branchTag && (
//                     <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold mt-1">
//                       <MapPin className="w-3 h-3" /> {item.branchTag}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Lightbox Image Preview Modal */}
//         {activeImage && (
//           <div
//             className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
//             onClick={() => setActiveImage(null)}
//           >
//             <div
//               className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setActiveImage(null)}
//                 className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
//                 aria-label="Close Preview"
//               >
//                 <X className="w-6 h-6" />
//               </button>

//               <div className="relative aspect-16/9 w-full bg-black">
//                 <Image
//                   src={activeImage.imageUrl}
//                   alt={activeImage.title}
//                   fill
//                   className="object-contain"
//                 />
//               </div>

//               <div className="p-6 bg-white space-y-2">
//                 <div className="flex items-center gap-2">
//                   <span className="text-xs font-bold uppercase tracking-wider bg-maroon-50 text-maroon-800 px-2.5 py-0.5 rounded border border-maroon-100">
//                     {activeImage.categoryLabel}
//                   </span>
//                   {activeImage.branchTag && (
//                     <span className="text-xs font-semibold text-gray-500">
//                       • {activeImage.branchTag}
//                     </span>
//                   )}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900">{activeImage.title}</h3>
//                 <p className="text-sm text-gray-600">{activeImage.description}</p>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// }


import React from 'react'

export default function GallerySection() {
  return (
    <div>
      hi
    </div>
  )
}

