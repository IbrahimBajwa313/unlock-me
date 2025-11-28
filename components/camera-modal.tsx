"use client"

import { Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CameraModalProps {
  isOpen: boolean
  onAllow: () => void
  onDeny: () => void
}

export function CameraModal({ isOpen, onAllow, onDeny }: CameraModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm mx-0 sm:mx-4 p-5 md:p-6 text-center">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-[#EFF6FF] rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
          <Camera className="w-6 h-6 md:w-8 md:h-8 text-[#2563EB]" />
        </div>

        <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Camera Access Required</h2>
        <p className="text-gray-500 mb-5 md:mb-6 text-sm md:text-base">
          We need access to your camera to verify your identity. Your photo will be processed securely.
        </p>

        <div className="space-y-2 md:space-y-3">
          <Button
            onClick={onAllow}
            className="w-full py-3.5 md:py-4 text-sm md:text-base font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl"
          >
            Allow
          </Button>

          <Button
            onClick={onDeny}
            variant="outline"
            className="w-full py-3.5 md:py-4 text-sm md:text-base font-medium border-gray-300 hover:bg-gray-50 rounded-xl bg-transparent"
          >
            Don't Allow
          </Button>

          <button className="text-xs md:text-sm text-gray-400 hover:text-gray-600 transition-colors pt-1">
            Remember my decision for one day
          </button>
        </div>
      </div>
    </div>
  )
}
