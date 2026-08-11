
import { Send } from 'lucide-react'
import React from 'react'

export default function ContactForm({ formData , handleSubmit , setFormData} : any) {
  return (
     <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            
            <div className="border-b border-gray-100 pb-4">
              <h3 className="text-2xl font-black text-gray-900">Message for Enquiry</h3>
              <p className="text-xs text-gray-600 mt-1">
                Fill this form to book a free demo class or enquire about home tuition.
              </p>
            </div>

             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Parent / Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentOrStudentName}
                      onChange={(e) => setFormData({ ...formData, parentOrStudentName: e.target.value })}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-100 outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-100 outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write Your Message here..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-100 outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Enquiry</span>
                </button>

                <p className="text-[11px] text-gray-500 text-center">
                  🔒 Your information is private and will only be used to contact you regarding admissions.
                </p>
              </form>

            {/* Direct Contact Info List */}
            {/* <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-maroon-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-900 block">Email Desk</span>
                  <a href={`mailto:${siteData.contact.email}`} className="text-gray-600 hover:text-maroon-800">
                    {siteData.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-maroon-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-900 block">Working Hours</span>
                  <span className="text-gray-600">{siteData.contact.workingHours}</span>
                </div>
              </div>
            </div> */}

          </div>
  )
}
