"use client"

import { Button } from "@/components/ui/button"

interface HowToAddLinkProps {
  onContinue: () => void
}

export function HowToAddLink({ onContinue }: HowToAddLinkProps) {
  return (
    <div className="max-w-2xl mx-auto py-4 md:py-8 px-0">
      {/* Title */}
      <div className="text-center mb-6 md:mb-10">
        <h1 className="text-lg md:text-2xl font-bold text-gray-900 mb-2">
          How to add link to collection and share it to your fans
        </h1>
        <p className="text-gray-500 text-sm md:text-base">Host your media on 1 link and generate more</p>
      </div>

      <div className="space-y-6 md:space-y-8 mb-8 md:mb-10">
        {/* Step 1 */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6">
          <div className="flex-shrink-0 w-24 md:w-28">
            <div className="bg-gray-100 rounded-lg border border-gray-200 p-2 md:p-3">
              <div className="grid grid-cols-4 gap-0.5 md:gap-1 mb-2 md:mb-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-3 h-3 md:w-4 md:h-4 bg-gray-300 rounded-sm" />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[8px] md:text-[10px] text-gray-500">Collection</span>
                <div className="w-6 h-3 md:w-8 md:h-4 bg-[#2563EB] rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 md:gap-3 text-center sm:text-left">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs md:text-sm font-bold">1</span>
            </div>
            <p className="text-gray-800 text-sm md:text-lg">Add content to your collection when you create a link</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6">
          <div className="flex-shrink-0 w-24 md:w-28">
            <div className="bg-gray-100 rounded-lg border border-gray-200 p-2 md:p-3">
              <p className="text-[10px] md:text-xs font-semibold text-gray-800 mb-0.5 md:mb-1">My Collection</p>
              <p className="text-[7px] md:text-[9px] text-gray-400 mb-1.5 md:mb-2 truncate">unlockin.me/jqud/jhd</p>
              <div className="bg-white border border-gray-300 rounded text-[8px] md:text-[10px] text-center py-1 md:py-1.5 font-medium">
                Copy
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 md:gap-3 text-center sm:text-left">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs md:text-sm font-bold">2</span>
            </div>
            <p className="text-gray-800 text-sm md:text-lg">
              {'Copy the link to My Collection from the "Account" page'}
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6">
          <div className="flex-shrink-0 w-24 md:w-28">
            <div className="bg-gray-100 rounded-lg border border-gray-200 p-2 md:p-3 space-y-1 md:space-y-1.5">
              <div className="flex items-center gap-1">
                <div className="px-1.5 md:px-2 py-0.5 md:py-1 bg-[#43E660] rounded text-[6px] md:text-[8px] text-white font-medium">
                  Linktree
                </div>
                <span className="text-[8px] md:text-[10px] text-yellow-500">★</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[8px] md:text-[10px] text-gray-400">☆</span>
                <span className="text-[8px] md:text-[10px] text-gray-600">Beacons</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[8px] md:text-[10px] text-gray-400">☆</span>
                <span className="text-[8px] md:text-[10px] text-gray-600">Feedlink</span>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 md:gap-3 text-center sm:text-left">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs md:text-sm font-bold">3</span>
            </div>
            <p className="text-gray-800 text-sm md:text-lg">
              {'Add your My Collection link to your favourite "link in bio" tool'}
            </p>
          </div>
        </div>
      </div>

      {/* Continue button */}
      <Button
        onClick={onContinue}
        className="w-full py-5 md:py-6 text-base md:text-lg font-semibold bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white rounded-xl"
      >
        Continue
      </Button>
    </div>
  )
}
