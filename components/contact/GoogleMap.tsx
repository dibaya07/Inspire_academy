import { siteData } from '@/config/siteData'
import { ExternalLink, MapPin } from 'lucide-react'
import React from 'react'

export default function GoogleMap({currentMapBranch , activeBranchMap , setActiveBranchMap} : any) {
  return (
      <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-maroon-700" />
                  <span>Branch Locations</span>
                </h3>

                <span className="text-xs font-semibold text-gray-500">2 Campuses</span>
              </div>

              {/* Branch Selector Tabs */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {siteData.branches.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setActiveBranchMap(b.id)}
                    className={`p-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                      activeBranchMap === b.id
                        ? 'bg-maroon-800 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-maroon-50'
                    }`}
                  >
                    {b.shortName}
                  </button>
                ))}
              </div>

              {/* Branch Detail & Map Embed */}
              <div className="space-y-3">
                <div className="p-3 bg-maroon-50/60 rounded-xl border border-maroon-100">
                  <p className="font-bold text-gray-900 text-sm">{currentMapBranch.name}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{currentMapBranch.address}, {currentMapBranch.city}</p>
                  <p className="text-xs font-semibold text-maroon-800 mt-1">Landmark: {currentMapBranch.landmark}</p>
                  <a
                    href={currentMapBranch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-maroon-700 hover:underline inline-flex items-center gap-1 mt-2"
                  >
                    Open in Google Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Google Maps iFrame */}
                <div className="aspect-4/3 w-full rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
                  <iframe
                    src={currentMapBranch.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    title={`${currentMapBranch.name} Location Map`}
                  />
                </div>
              </div>

            </div>

          </div>
  )
}
