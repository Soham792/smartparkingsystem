"use client"

import { motion } from "framer-motion"

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center gap-3"
    >
      <div className="relative w-10 h-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute inset-0 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600"
        />
        <div className="absolute inset-1 rounded-md bg-background flex items-center justify-center">
          <span className="text-lg font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
            P
          </span>
        </div>
      </div>
      <div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
          ParkFlow
        </h1>
        <p className="text-xs text-muted-foreground">Smart Parking</p>
      </div>
    </motion.div>
  )
}
