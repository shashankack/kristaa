"use client"

import { useSearchParams } from "next/navigation"

import { DealerSection } from "@/components/shared/DealerSection"

export function DealersEnquiry() {
  const params = useSearchParams()
  const size = params.get("size") ?? undefined

  return <DealerSection label="Enquiry form" defaultSize={size} />
}

export default DealersEnquiry
