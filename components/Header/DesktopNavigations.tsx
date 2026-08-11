import React from 'react'

export default function DesktopNavigations({navLinks , activeSection} : any) {
  return (
     <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link : any) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 relative ${
                    isActive
                      ? "text-maroon-800 bg-maroon-50/80 font-bold"
                      : "text-gray-700 hover:text-maroon-700 hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-maroon-700 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>
  )
}
