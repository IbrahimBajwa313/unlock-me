"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Bell, Copy, ChevronRight } from "lucide-react"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-0">
        {/* Link added notification */}
        <div className="bg-gray-100 rounded-lg px-3 md:px-4 py-2.5 md:py-3 flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <Bell className="w-4 h-4 md:w-5 md:h-5 text-gray-500 flex-shrink-0" />
          <span className="text-gray-700 font-medium text-sm md:text-base">Link added to My Collection</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Affiliated User card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Affiliated User</h2>
            <p className="text-gray-500 text-xs md:text-sm mb-3 md:mb-4">
              Host your media on 1 link and share it with your link in bio tool
            </p>
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2">
              <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm">
                Press to generate link
              </Button>
              <Button
                variant="outline"
                className="border-gray-300 rounded-lg px-3 md:px-4 py-2 bg-white text-xs md:text-sm"
              >
                Share Link
              </Button>
            </div>
          </div>

          {/* My Collection card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="text-lg md:text-xl font-bold text-gray-900">My Collection</h2>
              <Button
                variant="outline"
                className="border-gray-300 rounded-full px-3 md:px-4 py-1 text-xs md:text-sm bg-white"
              >
                <span className="mr-1">●</span> Preview
              </Button>
            </div>
            <p className="text-gray-500 text-xs md:text-sm mb-3 md:mb-4">One link, all your media, more income.</p>

            <div className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-2">
              {[
                { icon: <Copy className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />, label: "Copy" },
                {
                  icon: (
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                      <circle cx="12" cy="12" r="3.5" />
                    </svg>
                  ),
                  label: "Instagram",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                    </svg>
                  ),
                  label: "Telegram",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  label: "Twitter",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="6" cy="12" r="2" />
                      <circle cx="12" cy="12" r="2" />
                      <circle cx="18" cy="12" r="2" />
                    </svg>
                  ),
                  label: "More",
                },
              ].map((item) => (
                <button key={item.label} className="flex flex-col items-center gap-1 hover:opacity-70 flex-shrink-0">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[10px] md:text-xs text-gray-500">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Settings sections */}
        {[
          {
            title: "Account Settings",
            items: ["Personal Information", "Affiliated Users", "Bank Account", "Dynamic Links"],
          },
          { title: "Support", items: ["Frequently Asked Questions", "Contact Us", "Give Us Feedback"] },
          { title: "Legal", items: ["Privacy Policy", "Terms of Use"] },
        ].map((section) => (
          <div key={section.title} className="mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 md:mb-3">{section.title}</h3>
            <div className="space-y-0.5 md:space-y-1">
              {section.items.map((item) => (
                <button
                  key={item}
                  className="w-full flex items-center justify-between py-2.5 md:py-3 hover:bg-gray-50 transition-colors rounded-lg px-2"
                >
                  <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Danger Zone */}
        <div className="mb-4 md:mb-6">
          <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 md:mb-3">Danger Zone</h3>
          <div className="space-y-0.5 md:space-y-1">
            <button className="w-full flex items-center justify-between py-2.5 md:py-3 hover:bg-gray-50 transition-colors rounded-lg px-2">
              <span className="text-gray-700 text-sm md:text-base">Log Out</span>
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between py-2.5 md:py-3 hover:bg-gray-50 transition-colors rounded-lg px-2">
              <span className="text-red-500 text-sm md:text-base">Delete Account</span>
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Version */}
        <p className="text-gray-400 text-xs md:text-sm">VERSION 1.0</p>
      </div>
    </DashboardLayout>
  )
}
