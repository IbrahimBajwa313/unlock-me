"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { MoreVertical, ChevronRight, Building2, User, Info } from "lucide-react"

type WalletView = "main" | "setup" | "link-bank"

export default function WalletPage() {
  const [currentView, setCurrentView] = useState<WalletView>("main")

  // Main wallet view
  if (currentView === "main") {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto px-0">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Wallet</h1>

          {/* Pending balance bar */}
          <div className="bg-[#1E3A8A] text-white rounded-lg px-3 md:px-4 py-2.5 md:py-3 flex items-center justify-between mb-4 md:mb-6">
            <span className="font-medium text-sm md:text-base">Pending balance</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm md:text-base">$0.00</span>
              <span className="text-white/60">●</span>
            </div>
          </div>

          {/* Available balance card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4 md:mb-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">$0.00</p>
                <p className="text-base md:text-lg font-medium text-gray-900">Available Balance</p>
                <p className="text-gray-500 text-xs md:text-sm">Set up your wallet to start earning</p>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          <Button
            onClick={() => setCurrentView("setup")}
            className="w-full py-5 md:py-6 text-base md:text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl mb-6 md:mb-8"
          >
            Set up your wallet
          </Button>

          {/* Latest Transactions section */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base md:text-lg font-semibold text-gray-900">Latest Transactions</h2>
                <p className="text-gray-500 text-xs md:text-sm">Start by linking a payment method</p>
              </div>
              <button className="text-[#2563EB] text-xs md:text-sm font-medium hover:underline">View All</button>
            </div>

            {/* Empty state illustration */}
            <div className="flex justify-center md:justify-end py-4">
              <div className="w-28 h-20 md:w-32 md:h-24">
                <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="20" width="80" height="50" rx="8" fill="#E8EEFF" stroke="#2563EB" strokeWidth="2" />
                  <rect x="20" y="35" width="30" height="4" rx="2" fill="#2563EB" />
                  <rect x="20" y="45" width="20" height="4" rx="2" fill="#93C5FD" />
                  <circle cx="75" cy="45" r="12" fill="#2563EB" opacity="0.2" />
                  <path d="M75 40v10M70 45h10" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="45" cy="55" r="6" stroke="#2563EB" strokeWidth="1.5" fill="none" />
                  <circle cx="43" cy="54" r="1" fill="#2563EB" />
                  <circle cx="47" cy="54" r="1" fill="#2563EB" />
                  <path d="M43 57c1 1 3 1 4 0" stroke="#2563EB" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (currentView === "setup") {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto px-0">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Set up your wallet</h1>
          <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8">
            Complete these steps to withdraw cash to your bank account when you start making sales
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
            {/* Add bank account card */}
            <button
              onClick={() => setCurrentView("link-bank")}
              className="bg-white rounded-xl border border-gray-200 p-4 md:p-5 flex items-center gap-3 md:gap-4 hover:border-[#2563EB] hover:shadow-md transition-all text-left"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#E8EEFF] rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 md:w-6 md:h-6 text-[#2563EB]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm md:text-base">Add bank account</p>
                <p className="text-xs md:text-sm text-gray-500">No bank account linked</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>

            {/* Identity verified card */}
            <button className="bg-white rounded-xl border border-gray-200 p-4 md:p-5 flex items-center gap-3 md:gap-4 hover:border-[#2563EB] hover:shadow-md transition-all text-left">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#E8EEFF] rounded-xl flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 md:w-6 md:h-6 text-[#2563EB]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm md:text-base">Identity verified</p>
                <p className="text-xs md:text-sm text-green-600">Completed</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </div>

          {/* Info notice */}
          <div className="bg-gray-50 rounded-xl p-3 md:p-4 flex items-start gap-3">
            <div className="w-5 h-5 md:w-6 md:h-6 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Info className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              Our payment service provider requires you to complete an Identity check as part of mandatory regulatory
              requirements. If you don't complete this check when required, you'll be restricted from making
              withdrawals.
            </p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (currentView === "link-bank") {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto text-center px-0">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Link bank account</h1>
          <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8">
            Securely enter your bank details to start receiving payments
          </p>

          {/* Bank building icon */}
          <div className="flex justify-center mb-6 md:mb-8">
            <div className="w-24 h-24 md:w-32 md:h-32">
              <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="45" width="70" height="55" rx="4" fill="#E8EEFF" stroke="#2563EB" strokeWidth="2.5" />
                <path
                  d="M20 45L60 20L100 45"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="35" y="55" width="8" height="35" rx="2" fill="#2563EB" />
                <rect x="56" y="55" width="8" height="35" rx="2" fill="#2563EB" />
                <rect x="77" y="55" width="8" height="35" rx="2" fill="#2563EB" />
                <circle cx="85" cy="35" r="18" fill="white" stroke="#2563EB" strokeWidth="2" />
                <path d="M80 35h10M85 30v10" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">You haven't linked a bank account yet</h2>
          <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8">
            Add one now to start receiving your payments
          </p>

          <Button className="w-full py-5 md:py-6 text-base md:text-lg font-semibold bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white rounded-xl mb-6 md:mb-8">
            Add bank details
          </Button>

          {/* Info notice */}
          <div className="bg-gray-50 rounded-xl p-3 md:p-4 flex items-start gap-3 text-left">
            <div className="w-5 h-5 md:w-6 md:h-6 bg-[#2563EB] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Info className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              Our payment service provider requires you to complete an Identity check as part of mandatory regulatory
              requirements. If you don't complete this check when required, you'll be restricted from making
              withdrawals.
            </p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return null
}
