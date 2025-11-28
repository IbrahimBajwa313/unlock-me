"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { Plus, X, FileIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface FileUploadZoneProps {
  onFileSelect?: (file: File | null) => void
  selectedFile?: File | null
  previewUrl?: string | null
}

export function FileUploadZone({ onFileSelect, selectedFile, previewUrl }: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [internalFile, setInternalFile] = useState<File | null>(null)
  const [internalPreview, setInternalPreview] = useState<string | null>(null)

  const file = selectedFile ?? internalFile
  const preview = previewUrl ?? internalPreview

  const handleFileChange = (newFile: File | null) => {
    if (onFileSelect) {
      onFileSelect(newFile)
    } else {
      setInternalFile(newFile)
      if (newFile) {
        const url = URL.createObjectURL(newFile)
        setInternalPreview(url)
      } else {
        setInternalPreview(null)
      }
    }
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      handleFileChange(droppedFile)
    }
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const inputFile = e.target.files?.[0]
    if (inputFile) {
      handleFileChange(inputFile)
    }
  }, [])

  const handleRemoveFile = useCallback(() => {
    handleFileChange(null)
  }, [])

  const isImage = file?.type.startsWith("image/")

  if (file) {
    return (
      <div className="relative bg-white rounded-xl border-2 border-dashed border-[#2563EB]/30 p-6">
        <button
          onClick={handleRemoveFile}
          className="absolute top-4 right-4 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center justify-center min-h-[200px]">
          {isImage && preview ? (
            <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden border border-gray-200">
              <Image src={preview || "/placeholder.svg"} alt="Preview" fill className="object-contain" />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-[#EFF6FF] rounded-lg flex items-center justify-center">
                <FileIcon className="w-8 h-8 text-[#2563EB]" />
              </div>
              <span className="text-sm text-gray-700 font-medium">{file.name}</span>
            </div>
          )}
          <p className="mt-4 text-sm text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
        </div>
      </div>
    )
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative bg-[#EFF6FF] rounded-xl border-2 border-dashed border-[#2563EB]/40 transition-all cursor-pointer",
        isDragging && "border-[#2563EB] bg-[#DBEAFE]",
      )}
    >
      <input
        type="file"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        accept=".jpg,.jpeg,.png,.mp4,.docx,.pdf,.doc,.xlsx,.xls,.pptx,.ppt"
      />

      <div className="flex flex-col items-center justify-center py-16 px-6">
        <div className="w-12 h-12 flex items-center justify-center mb-4">
          <Plus className="w-10 h-10 text-[#2563EB]" strokeWidth={1.5} />
        </div>

        <p className="text-lg text-gray-800 mb-2">
          Tap to <span className="text-[#2563EB] underline font-medium">upload</span> or choose from files
        </p>

        <p className="text-sm text-gray-500">
          Supported formats: JPG, PNG, MP4, Docx and many more - Max file size 1 GB
        </p>
      </div>
    </div>
  )
}
