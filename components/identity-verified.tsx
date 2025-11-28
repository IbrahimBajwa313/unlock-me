"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface IdentityVerifiedProps {
  onContinue: () => void
}

export function IdentityVerified({ onContinue }: IdentityVerifiedProps) {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-8 md:py-12 px-0">
      <div className="relative mb-6 md:mb-8">
        <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[#D4B896]">
          <img
            src="/young-man-portrait-photo-professional.jpg"
            alt="Verified user"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Green checkmark badge */}
        <div className="absolute top-1 right-1 md:top-2 md:right-2 w-8 h-8 md:w-10 md:h-10 bg-[#22C55E] rounded-full flex items-center justify-center border-2 md:border-4 border-white">
          <Check className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </div>
      </div>

      <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3 text-center">Identity Verified</h1>

      <p className="text-gray-500 text-center max-w-md mb-6 md:mb-8 text-sm md:text-base px-4">
        Your smile just unlocked a world of possibilities.
        <br />
        You're officially you, and that's awesome!
      </p>

      <Button
        onClick={onContinue}
        className="w-full max-w-md py-5 md:py-6 text-base md:text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl"
      >
        Continue
      </Button>
    </div>
  )
}
