"use client"

import { Button } from "@/components/ui/button"

interface CollectionPhoneProps {
  onContinue: () => void
}

export function CollectionPhone({ onContinue }: CollectionPhoneProps) {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center py-4 md:py-8 px-0">
      {/* Title */}
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-2 italic px-2">
        Gather multiple links in one place with Collection
      </h1>
      <p className="text-gray-500 text-center mb-6 md:mb-8 text-sm md:text-base px-2">
        Host your media on 1 link and share it with your link in bio tool
      </p>

      <div className="relative w-56 md:w-72 mb-6 md:mb-8">
        {/* Phone frame */}
        <div className="bg-gray-900 rounded-[2rem] md:rounded-[3rem] p-2 md:p-3 shadow-2xl">
          {/* Phone screen */}
          <div className="bg-white rounded-[1.75rem] md:rounded-[2.5rem] overflow-hidden">
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 md:px-6 py-1.5 md:py-2 bg-white">
              <span className="text-xs md:text-sm font-medium">9:41</span>
              <div className="w-16 md:w-20 h-5 md:h-6 bg-black rounded-full" />
              <div className="flex items-center gap-1 text-[10px] md:text-xs">
                <span>●●●</span>
                <span>📶</span>
                <span>🔋</span>
              </div>
            </div>

            {/* App content */}
            <div className="px-3 md:px-4 pb-3 md:pb-4">
              {/* Logo */}
              <div className="flex items-center gap-1.5 md:gap-2 py-3 md:py-4">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-[#1E3A8A] rounded flex items-center justify-center">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900 text-xs md:text-sm">UNLOCKIN.ME</span>
              </div>

              {/* Collection banner */}
              <div className="bg-[#1E3A8A] rounded-lg md:rounded-xl p-3 md:p-4 mb-3 md:mb-4">
                <p className="text-white font-medium text-xs md:text-sm">Link added to My Collection</p>
                <p className="text-white/70 text-[10px] md:text-xs">There are no transactions for the moment</p>
              </div>

              {/* Content grid with $7.50 prices */}
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <div className="relative aspect-square bg-gray-200 rounded-lg md:rounded-xl overflow-hidden">
                  <div className="absolute top-1.5 md:top-2 left-1.5 md:left-2 w-5 h-5 md:w-6 md:h-6 bg-black/50 rounded flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                    <span className="text-white font-bold text-sm md:text-lg">$7.50</span>
                  </div>
                </div>
                <div className="relative aspect-square bg-gray-200 rounded-lg md:rounded-xl overflow-hidden">
                  <div className="absolute top-1.5 md:top-2 left-1.5 md:left-2 w-5 h-5 md:w-6 md:h-6 bg-black/50 rounded flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-3">
                    <span className="text-white font-bold text-sm md:text-lg">$7.50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continue button */}
      <Button
        onClick={onContinue}
        className="w-full max-w-md py-5 md:py-6 text-base md:text-lg font-semibold bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white rounded-xl"
      >
        Continue
      </Button>
    </div>
  )
}
