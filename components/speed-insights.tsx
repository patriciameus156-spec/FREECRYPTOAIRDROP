"use client"

import { useEffect } from "react"
import { injectSpeedInsights } from "@vercel/speed-insights"

export function SpeedInsights() {
  useEffect(() => {
    injectSpeedInsights()
  }, [])

  return null
}
