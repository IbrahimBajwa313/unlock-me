"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ArrowUpDown, CheckCircle, XCircle, Check } from "lucide-react"
import Image from "next/image"

const mockLinks = [
  {
    id: 1,
    thumbnail: "/portrait-photo-person.png",
    date: "23 April 24",
    expiryStatus: "Expires in 7 days",
    expiryColor: "text-[#2563EB] bg-blue-50",
    hasCollection: true,
    earning: 0,
    status: "earning",
  },
  {
    id: 2,
    thumbnail: "/scenic-mountain-sunset-landscape.jpg",
    date: "23 April 24",
    expiryStatus: "Never Expires",
    expiryColor: "text-green-600 bg-green-50",
    hasCollection: true,
    earning: 0,
    status: "earning",
  },
  {
    id: 3,
    thumbnail: "/desert-canyon-landscape-photo.jpg",
    date: "23 April 24",
    expiryStatus: "Expired",
    expiryColor: "text-red-500 bg-red-50",
    hasCollection: false,
    earning: 0,
    status: "inactive",
  },
  {
    id: 4,
    thumbnail: "/tropical-beach-sunset-photo.jpg",
    date: "23 April 24",
    expiryStatus: "Expires in 12 days",
    expiryColor: "text-[#2563EB] bg-blue-50",
    hasCollection: true,
    earning: 0,
    status: "earning",
  },
]

const sortOptions = [
  { id: "active", label: "Active" },
  { id: "expired", label: "Expired" },
  { id: "most-earning", label: "Most Earning" },
  { id: "most-views", label: "Most Views" },
  { id: "expire-soon", label: "Expire Soon" },
  { id: "collection", label: "Collection" },
]

export default function LinksPage() {
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [selectedSort, setSelectedSort] = useState("active")

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto px-0">
        {/* Header with title and sort */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Links</h1>
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-1 md:gap-2 text-[#2563EB] font-medium hover:underline text-sm md:text-base"
            >
              <ArrowUpDown className="w-4 h-4" />
              Sort
            </button>

            {/* Sort dropdown menu */}
            {showSortDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowSortDropdown(false)} />
                <div className="absolute right-0 top-full mt-2 w-44 md:w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  {sortOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        setSelectedSort(option.id)
                        setShowSortDropdown(false)
                      }}
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 text-left hover:bg-gray-50 flex items-center gap-2 md:gap-3"
                    >
                      {selectedSort === option.id ? (
                        <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                      )}
                      <span className="text-gray-900 text-sm md:text-base">{option.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Links list */}
        <div className="space-y-3 md:space-y-4">
          {mockLinks.map((link) => (
            <div
              key={link.id}
              className="bg-white rounded-xl border border-gray-200 p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-12 md:w-20 md:h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                <Image
                  src={link.thumbnail || "/placeholder.svg"}
                  alt="Link thumbnail"
                  width={80}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-base md:text-lg">{link.date}</p>
                <span className={`inline-block text-xs md:text-sm px-2 py-0.5 rounded ${link.expiryColor} mt-1`}>
                  {link.expiryStatus}
                </span>
                {link.hasCollection && (
                  <div className="mt-1.5 md:mt-2">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-[#E5FF00] rounded flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="md:w-[14px] md:h-[14px]">
                        <rect x="1" y="1" width="5" height="5" rx="1" fill="#1E3A8A" />
                        <rect x="8" y="1" width="5" height="5" rx="1" fill="#1E3A8A" />
                        <rect x="1" y="8" width="5" height="5" rx="1" fill="#1E3A8A" />
                        <rect x="8" y="8" width="5" height="5" rx="1" fill="#1E3A8A" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>

              {/* Earning and status */}
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-gray-900 text-sm md:text-base">${link.earning.toFixed(2)}</p>
                <div
                  className={`flex items-center gap-1 justify-end mt-1 ${link.status === "earning" ? "text-green-600" : "text-red-500"}`}
                >
                  {link.status === "earning" ? (
                    <>
                      <CheckCircle className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="text-xs md:text-sm">Earning</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="text-xs md:text-sm">Inactive</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
