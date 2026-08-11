import { ShieldCheck, X } from 'lucide-react'
import React from 'react'

export default function PrivacyPolicy({setPrivacyModalOpen} : any) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[85vh] overflow-y-auto relative">
            <button
              onClick={() => setPrivacyModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-maroon-800 font-bold">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-xl font-black">Privacy Policy & Student Safety Standards</h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              <p>
                <strong>1. Data Protection:</strong> Inspire Academy respects the privacy of all students and parents. Information collected through our contact forms is used strictly for admission communication and progress updates.
              </p>
              <p>
                <strong>2. No Commercial Sharing:</strong> We do not sell, trade, or transfer student or parent personal information to third-party marketing entities.
              </p>
              {/* <p>
                <strong>3. Campus Safety & CCTV:</strong> Our physical campuses are equipped with CCTV monitoring for student safety. Footage is retained securely and accessed only by authorized safety officers.
              </p> */}
              <p>
                <strong>4. Home Tuition Tutors:</strong> All home tutors deployed by Inspire Academy undergo thorough background verification and academic credential checks.
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 text-right">
              <button
                onClick={() => setPrivacyModalOpen(false)}
                className="px-5 py-2 bg-maroon-800 text-white font-bold text-xs rounded-xl"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
  )
}
