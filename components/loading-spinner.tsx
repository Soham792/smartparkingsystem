"use client"

import { motion } from "framer-motion"

export function LoadingSpinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      className="w-8 h-8 border-4 border-amber-500/20 border-t-amber-500 rounded-full"
    />
  )
}
