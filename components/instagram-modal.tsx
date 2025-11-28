"use client"

interface InstagramModalProps {
  isOpen: boolean
  onClose: () => void
  onAllow: () => void
}

export function InstagramModal({ isOpen, onClose, onAllow }: InstagramModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#F5F5F0] rounded-2xl w-full max-w-sm mx-4 overflow-hidden shadow-xl">
        <div className="p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">"Unlockin" wants to open</h2>
          <h2 className="text-xl font-semibold text-gray-900">"Instagram"</h2>
        </div>

        <div className="border-t border-gray-300 flex">
          <button
            onClick={onClose}
            className="flex-1 py-4 text-[#007AFF] font-medium text-lg hover:bg-gray-100 transition-colors border-r border-gray-300"
          >
            Don't Allow
          </button>
          <button
            onClick={onAllow}
            className="flex-1 py-4 text-[#007AFF] font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  )
}
