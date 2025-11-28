"use client"

import { useState } from "react"
import { Play, Copy, Check, MoreHorizontal, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InstagramModal } from "@/components/instagram-modal"

interface LinkGeneratedProps {
  price: number
  onAddToCollection: () => void
}

export function LinkGenerated({ price, onAddToCollection }: LinkGeneratedProps) {
  const [copied, setCopied] = useState(false)
  const [showInstagramModal, setShowInstagramModal] = useState(false)
  const link = "unlockin.me/x/gud/354f"

  const handleCopy = () => {
    navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleAddToStory = () => {
    setShowInstagramModal(true)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 md:space-y-6 px-0">
      {/* Media preview with price overlay */}
      <div className="relative bg-gray-200 rounded-xl overflow-hidden aspect-video">
        <img src="/blurred-food-photography-content.jpg" alt="Preview" className="w-full h-full object-cover" />
        {/* Play button and price overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white/80 rounded-full flex items-center justify-center mb-2 md:mb-4">
            <Play className="w-6 h-6 md:w-8 md:h-8 text-gray-700 ml-1" fill="currentColor" />
          </div>
          <p className="text-white text-base md:text-lg">Unlock for</p>
          <p className="text-white text-2xl md:text-4xl font-bold">Rs {price.toFixed(2)}</p>
        </div>
      </div>

      {/* Attach link section */}
      <div className="text-center">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900">Attach the link to your story</h2>
      </div>

      {/* Link input with copy button */}
      <div className="flex items-center gap-2 md:gap-3 bg-white rounded-xl border border-gray-200 p-2 md:p-3">
        <input
          type="text"
          value={link}
          readOnly
          className="flex-1 bg-transparent border-none outline-none text-gray-700 px-2 text-sm md:text-base min-w-0"
        />
        <Button
          onClick={handleCopy}
          variant="outline"
          className="flex items-center gap-1 md:gap-2 bg-gray-100 hover:bg-gray-200 border-0 rounded-lg px-3 md:px-4 flex-shrink-0"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span className="hidden sm:inline">Copy</span>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Top row on mobile: Add to Story + icon buttons */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          {/* Add to Story button - Yellow */}
          <Button
            onClick={handleAddToStory}
            className="flex-1 sm:flex-none py-3 md:py-4 bg-[#E8F54C] hover:bg-[#DCE94A] text-black font-semibold rounded-xl flex items-center justify-center gap-2 px-4 md:px-6"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            <span className="text-sm md:text-base">Add to Story</span>
          </Button>

          {/* Icon buttons */}
          <Button
            variant="outline"
            className="w-10 h-10 md:w-12 md:h-12 p-0 rounded-xl border-gray-200 bg-white flex-shrink-0"
          >
            <MoreHorizontal className="w-4 h-4 md:w-5 md:h-5" />
          </Button>

          <Button
            variant="outline"
            className="w-10 h-10 md:w-12 md:h-12 p-0 rounded-xl border-gray-200 bg-white flex-shrink-0"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
            </svg>
          </Button>

          <Button
            variant="outline"
            className="w-10 h-10 md:w-12 md:h-12 p-0 rounded-xl border-gray-200 bg-white flex-shrink-0"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Button>
        </div>

        {/* Add to collection button - full width on mobile */}
        <Button
          onClick={onAddToCollection}
          variant="outline"
          className="w-full sm:flex-1 py-3 md:py-4 rounded-xl border-gray-200 bg-white flex items-center justify-between px-3 md:px-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 md:w-8 md:h-8 bg-[#E8F54C] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-medium">Add this link to your collection</span>
          </div>
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400 flex-shrink-0" />
        </Button>
      </div>

      {/* Instagram Modal */}
      <InstagramModal
        isOpen={showInstagramModal}
        onClose={() => setShowInstagramModal(false)}
        onAllow={() => setShowInstagramModal(false)}
      />
    </div>
  )
}
