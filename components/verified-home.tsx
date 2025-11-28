"use client"

import type React from "react"
import { useState } from "react"
import { Play, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VerifiedHomeProps {
  price: number
  onPriceChange: (price: number) => void
  onGenerateLink: () => void
}

export function VerifiedHome({ price, onPriceChange, onGenerateLink }: VerifiedHomeProps) {
  const [inputValue, setInputValue] = useState(price.toFixed(2))
  const [showBanner, setShowBanner] = useState(true)

  const userGets = (price * 0.8).toFixed(2)

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, "")
    setInputValue(rawValue)
    const numValue = Number.parseFloat(rawValue) || 0
    onPriceChange(numValue)
  }

  const handleBlur = () => {
    const numValue = Number.parseFloat(inputValue) || 0
    setInputValue(numValue.toFixed(2))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 md:space-y-6 px-0">
      {/* Verified banner */}
      {showBanner && (
        <div className="bg-[#22C55E] text-white rounded-full py-2.5 md:py-3 px-4 md:px-6 flex items-center justify-center gap-2 mx-auto max-w-xs md:max-w-md">
          <CheckCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
          <span className="font-medium text-sm md:text-base">Your account is now verified.</span>
        </div>
      )}

      {/* Media preview with blurred background */}
      <div className="relative bg-gray-200 rounded-xl overflow-hidden aspect-video">
        <img src="/blurred-food-photography-content.jpg" alt="Preview" className="w-full h-full object-cover" />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white/80 rounded-full flex items-center justify-center">
            <Play className="w-6 h-6 md:w-8 md:h-8 text-gray-700 ml-1" fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Price display */}
      <div className="text-center text-gray-500 text-xs md:text-sm">You'll get Rs. {userGets}</div>

      {/* Price input */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
        <div className="flex items-center justify-center">
          <span className="text-2xl md:text-3xl font-semibold text-gray-900">Rs </span>
          <input
            type="text"
            value={inputValue}
            onChange={handlePriceChange}
            onBlur={handleBlur}
            className="text-2xl md:text-3xl font-semibold text-gray-900 bg-transparent border-none outline-none text-center w-24 md:w-32"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Generate Link button */}
      <Button
        onClick={onGenerateLink}
        className="w-full py-5 md:py-6 text-base md:text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl"
      >
        Generate Link
      </Button>
    </div>
  )
}
