import React from 'react'

export default function QuickNavigation() {
  return (
   <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-gray-300 font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">About Founder</a></li>
              {/* <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Courses & Classes</a></li> */}
              <li><a href="#faculty" className="hover:text-white transition-colors">Faculty Members</a></li>
              {/* <li><a href="#results" className="hover:text-white transition-colors">Results & Toppers</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Campus Gallery</a></li> */}
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Desk</a></li>
            </ul>
          </div>
  )
}
