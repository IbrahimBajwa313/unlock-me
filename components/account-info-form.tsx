"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AccountInfoFormProps {
  onContinue: (data: AccountData) => void
}

export interface AccountData {
  country: string
  firstName: string
  lastName: string
  email: string
}

const countries = [
  "Pakistan",
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "China",
]

export function AccountInfoForm({ onContinue }: AccountInfoFormProps) {
  const [formData, setFormData] = useState<AccountData>({
    country: "Pakistan",
    firstName: "",
    lastName: "",
    email: "",
  })
  const [isCountryOpen, setIsCountryOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onContinue(formData)
  }

  return (
    <div className="max-w-2xl mx-auto px-0">
      <div className="mb-4 md:mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Account Information</h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">Enter your details to start receiving payments</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 space-y-4 md:space-y-5"
      >
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5 md:mb-2">Country</label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsCountryOpen(!isCountryOpen)}
              className="w-full px-3 md:px-4 py-2.5 md:py-3 text-left bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between hover:border-gray-300 transition-colors text-sm md:text-base"
            >
              <span className="text-gray-700">{formData.country}</span>
              <ChevronDown
                className={`w-4 h-4 md:w-5 md:h-5 text-gray-400 transition-transform ${isCountryOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isCountryOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-48 overflow-y-auto">
                {countries.map((country) => (
                  <button
                    key={country}
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, country })
                      setIsCountryOpen(false)
                    }}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 text-left hover:bg-gray-50 text-gray-700 transition-colors text-sm md:text-base"
                  >
                    {country}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5 md:mb-2">First Name</label>
          <input
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563EB] transition-colors text-sm md:text-base"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5 md:mb-2">Last Name</label>
          <input
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563EB] transition-colors text-sm md:text-base"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5 md:mb-2">Email</label>
          <input
            type="email"
            placeholder="Email address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563EB] transition-colors text-sm md:text-base"
          />
        </div>

        <Button
          type="submit"
          className="w-full py-5 md:py-6 text-base md:text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl mt-2 md:mt-4"
        >
          Continue
        </Button>
      </form>
    </div>
  )
}
