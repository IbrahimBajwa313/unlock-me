"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { FileUploadZone } from "@/components/file-upload-zone"
import { PriceInput } from "@/components/price-input"
import { AuthModal } from "@/components/auth-modal"
import { AccountInfoForm } from "@/components/account-info-form"
import { VerificationScreen } from "@/components/verification-screen"
import { CameraModal } from "@/components/camera-modal"
import { FaceVerification } from "@/components/face-verification"
import { IdentityVerified } from "@/components/identity-verified"
import { VerifiedHome } from "@/components/verified-home"
import { LinkGenerated } from "@/components/link-generated"
import { CollectionPhone } from "@/components/collection-phone"
import { CollectionPower } from "@/components/collection-power"
import { HowToAddLink } from "@/components/how-to-add-link"
import { Button } from "@/components/ui/button"

type FlowStep =
  | "upload"
  | "auth"
  | "account-info"
  | "verification"
  | "camera-permission"
  | "face-scan"
  | "identity-verified"
  | "verified-home"
  | "link-generated"
  | "collection-phone"
  | "collection-power"
  | "how-to-add"

export default function HomePage() {
  const [price, setPrice] = useState(25)
  const [currentStep, setCurrentStep] = useState<FlowStep>("upload")
  const [isVerified, setIsVerified] = useState(false)

  const handleGenerateLink = () => {
    if (isVerified) {
      setCurrentStep("link-generated")
    } else {
      setCurrentStep("auth")
    }
  }

  const handleAuthContinue = () => {
    setCurrentStep("account-info")
  }

  const handleAccountInfoContinue = () => {
    setCurrentStep("verification")
  }

  const handleStartVerification = () => {
    setCurrentStep("camera-permission")
  }

  const handleCameraAllow = () => {
    setCurrentStep("face-scan")
  }

  const handleCameraDeny = () => {
    setCurrentStep("verification")
  }

  const handleFaceVerified = () => {
    setCurrentStep("identity-verified")
  }

  const handleVerificationComplete = () => {
    setIsVerified(true)
    setCurrentStep("verified-home")
  }

  const handleVerifiedGenerateLink = () => {
    setCurrentStep("link-generated")
  }

  const handleAddToCollection = () => {
    setCurrentStep("collection-phone")
  }

  const handleCollectionPhoneContinue = () => {
    setCurrentStep("collection-power")
  }

  const handleCollectionPowerContinue = () => {
    setCurrentStep("how-to-add")
  }

  const handleHowToAddContinue = () => {
    setCurrentStep("verified-home")
  }

  const renderContent = () => {
    switch (currentStep) {
      case "account-info":
        return <AccountInfoForm onContinue={handleAccountInfoContinue} />

      case "verification":
        return <VerificationScreen onStartVerification={handleStartVerification} />

      case "face-scan":
        return <FaceVerification onVerified={handleFaceVerified} />

      case "identity-verified":
        return <IdentityVerified onContinue={handleVerificationComplete} />

      case "verified-home":
        return <VerifiedHome price={price} onPriceChange={setPrice} onGenerateLink={handleVerifiedGenerateLink} />

      case "link-generated":
        return <LinkGenerated price={price} onAddToCollection={handleAddToCollection} />

      case "collection-phone":
        return <CollectionPhone onContinue={handleCollectionPhoneContinue} />

      case "collection-power":
        return <CollectionPower onContinue={handleCollectionPowerContinue} />

      case "how-to-add":
        return <HowToAddLink onContinue={handleHowToAddContinue} />

      default:
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <FileUploadZone />
            <PriceInput value={price} onChange={setPrice} />
            <Button
              onClick={handleGenerateLink}
              className="w-full py-6 text-lg font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl"
            >
              Generate Link
            </Button>
          </div>
        )
    }
  }

  return (
    <DashboardLayout>
      {renderContent()}

      <AuthModal
        isOpen={currentStep === "auth"}
        onClose={() => setCurrentStep("upload")}
        onContinue={handleAuthContinue}
      />

      <CameraModal isOpen={currentStep === "camera-permission"} onAllow={handleCameraAllow} onDeny={handleCameraDeny} />
    </DashboardLayout>
  )
}
