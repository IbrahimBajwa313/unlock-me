"use client"

import { Button } from "@/components/ui/button"

interface CollectionPowerProps {
  onContinue: () => void
}

export function CollectionPower({ onContinue }: CollectionPowerProps) {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center py-4 md:py-8 px-0">
      {/* Title and features */}
      <div className="w-full mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
          The power of Unlockin.me in a single link
        </h1>

        <div className="space-y-3 md:space-y-4">
          <div className="flex items-start gap-2 md:gap-3">
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-0.5 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
              <line x1="12" y1="2" x2="12" y2="12" />
            </svg>
            <span className="text-gray-700 text-sm md:text-base">
              You can remove a link from your collection at any time.
            </span>
          </div>
          <div className="flex items-start gap-2 md:gap-3">
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-0.5 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span className="text-gray-700 text-sm md:text-base">
              {"No one can access your collection if you don't share the link."}
            </span>
          </div>
          <div className="flex items-start gap-2 md:gap-3">
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-gray-500 mt-0.5 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span className="text-gray-700 text-sm md:text-base">
              Compatible with all tools such as Linktree, Beacons, etc.
            </span>
          </div>
        </div>
      </div>

      <div className="relative w-52 md:w-64 mb-6 md:mb-8">
        <div className="bg-gray-900 rounded-[2rem] md:rounded-[2.5rem] p-1.5 md:p-2 shadow-2xl">
          <div className="bg-white rounded-[1.75rem] md:rounded-[2rem] overflow-hidden">
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 md:px-5 py-1.5 md:py-2 bg-white">
              <span className="text-[10px] md:text-xs font-medium">9:41</span>
              <div className="w-16 md:w-20 h-5 md:h-6 bg-black rounded-full" />
              <div className="flex items-center gap-1 text-[10px] md:text-xs">
                <span>●●●</span>
                <span>▮</span>
              </div>
            </div>

            {/* App content */}
            <div className="px-2.5 md:px-3 pb-3 md:pb-4">
              <div className="flex items-center gap-1.5 md:gap-2 py-2.5 md:py-3">
                <div className="w-4 h-4 md:w-5 md:h-5 bg-[#1E3A8A] rounded flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900 text-[10px] md:text-sm">UNLOCKIN.ME</span>
              </div>

              <div className="bg-[#1E3A8A] rounded-md md:rounded-lg p-2.5 md:p-3 mb-2.5 md:mb-3">
                <p className="text-white font-medium text-[10px] md:text-xs">Link added to My Collection</p>
                <p className="text-white/70 text-[8px] md:text-[10px]">There are no transactions for the moment</p>
              </div>

              <div className="grid grid-cols-2 gap-1.5 md:gap-2">
                <div className="relative aspect-square bg-gray-200 rounded-md md:rounded-lg overflow-hidden">
                  <div className="absolute top-1 left-1 w-4 h-4 md:w-5 md:h-5 bg-black/50 rounded flex items-center justify-center">
                    <svg className="w-2 h-2 md:w-2.5 md:h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="relative aspect-square bg-gray-200 rounded-md md:rounded-lg overflow-hidden">
                  <div className="absolute top-1 left-1 w-4 h-4 md:w-5 md:h-5 bg-black/50 rounded flex items-center justify-center">
                    <svg className="w-2 h-2 md:w-2.5 md:h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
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
