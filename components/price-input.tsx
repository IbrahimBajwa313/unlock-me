"use client"

import type React from "react"

import { useState } from "react"

interface PriceInputProps {
  value: number
  onChange: (value: number) => void
}

export function PriceInput({ value, onChange }: PriceInputProps) {
  const [inputValue, setInputValue] = useState(value.toFixed(2))

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, "")
    setInputValue(rawValue)

    const numValue = Number.parseFloat(rawValue) || 0
    onChange(numValue)
  }

  const handleBlur = () => {
    const numValue = Number.parseFloat(inputValue) || 0
    setInputValue(numValue.toFixed(2))
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <p className="text-center text-gray-600 text-sm mb-2">Set a price</p>
      <div className="flex items-center justify-center">
        <span className="text-3xl font-semibold text-gray-900">Rs </span>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className="text-3xl font-semibold text-gray-900 bg-transparent border-none outline-none text-center w-32"
          placeholder="0.00"
        />
      </div>
    </div>
  )
}
