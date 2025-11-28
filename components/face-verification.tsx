"use client"

import { useState, useEffect } from "react"
import { Loader2 } from "lucide-react"

interface FaceVerificationProps {
  onVerified: () => void
}

export function FaceVerification({ onVerified }: FaceVerificationProps) {
  const [stage, setStage] = useState<"capturing" | "processing" | "done">("capturing")

  useEffect(() => {
    // Simulate capture after 2 seconds
    const captureTimer = setTimeout(() => {
      setStage("processing")
    }, 2000)

    return () => clearTimeout(captureTimer)
  }, [])

  useEffect(() => {
    if (stage === "processing") {
      // Simulate processing for 2.5 seconds then complete
      const processTimer = setTimeout(() => {
        setStage("done")
        onVerified()
      }, 2500)

      return () => clearTimeout(processTimer)
    }
  }, [stage, onVerified])

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-12">
      <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-[#2563EB] mb-8">
        {/* Simulated camera view with placeholder */}
        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
          <img src="/camera-selfie-view-face-outline.jpg" alt="Camera view" className="w-full h-full object-cover" />
        </div>

        {stage === "capturing" && (
          <div className="absolute inset-0 border-4 border-dashed border-white/50 rounded-full animate-pulse" />
        )}

        {stage === "processing" && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          </div>
        )}
      </div>

      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        {stage === "capturing"
          ? "Position your face in the frame"
          : stage === "processing"
            ? "Verifying your identity..."
            : "Processing..."}
      </h2>

      <p className="text-gray-500 text-center max-w-md">
        {stage === "capturing"
          ? "Make sure your face is clearly visible and well-lit"
          : stage === "processing"
            ? "Please wait while we verify your identity"
            : "Almost done..."}
      </p>

      {stage === "capturing" && (
        <div className="mt-6 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-gray-500">Camera active - capturing in a moment...</span>
        </div>
      )}
    </div>
  )
}
