"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface EnhancedCardProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function EnhancedCard({ children, delay = 0, className = "" }: EnhancedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.23, 1, 0.32, 1],
      }}
      whileHover={{
        y: -4,
        boxShadow: "0 0 40px rgba(255, 165, 0, 0.1)",
      }}
      className={`glass rounded-xl border border-white/10 transition-all ${className}`}
    >
      {children}
    </motion.div>
  )
}
