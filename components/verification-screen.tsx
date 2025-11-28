"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VerificationScreenProps {
  onStartVerification: () => void
}

export function VerificationScreen({ onStartVerification }: VerificationScreenProps) {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-8 md:py-12 px-0">
      <div className="mb-6 md:mb-8">
        <svg
          width="100"
          height="100"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-20 h-20 md:w-[120px] md:h-[120px]"
        >
          {/* Top left corner */}
          <path d="M10 35V20C10 14.477 14.477 10 20 10H35" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          {/* Top right corner */}
          <path d="M85 10H100C105.523 10 110 14.477 110 20V35" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          {/* Bottom left corner */}
          <path d="M10 85V100C10 105.523 14.477 110 20 110H35" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          {/* Bottom right corner */}
          <path
            d="M85 110H100C105.523 110 110 105.523 110 100V85"
            stroke="#2563EB"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Face circle */}
          <circle cx="60" cy="55" r="20" stroke="#2563EB" strokeWidth="4" />
          {/* Body arc */}
          <path
            d="M35 95C35 81.193 46.193 70 60 70C73.807 70 85 81.193 85 95"
            stroke="#2563EB"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 text-center">Let's get you verified</h1>
      <p className="text-gray-500 mb-6 md:mb-8 text-sm md:text-base text-center">
        We'll just need a moment to verify your identity.
      </p>

      <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 w-full max-w-md mb-4 md:mb-6">
        <div className="space-y-3 md:space-y-4">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
            <span className="text-gray-700 text-sm md:text-base">Check if your device's camera is uncovered</span>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
            <span className="text-gray-700 text-sm md:text-base">Be prepared to snap a quick selfie</span>
          </div>
        </div>
      </div>

      <Button
        onClick={onStartVerification}
        className="w-full max-w-md py-5 md:py-6 text-base md:text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl"
      >
        Start Verification
      </Button>
    </div>
  )
}
