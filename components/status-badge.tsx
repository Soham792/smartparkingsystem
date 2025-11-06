"use client"

import { motion } from "framer-motion"

interface StatusBadgeProps {
  status: "online" | "offline" | "warning" | "success"
  label: string
  animated?: boolean
}

export function StatusBadge({ status, label, animated = true }: StatusBadgeProps) {
  const statusColors = {
    online: "emerald",
    offline: "red",
    warning: "amber",
    success: "green",
  }

  const color = statusColors[status]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2"
    >
      {animated && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className={`w-3 h-3 rounded-full bg-${color}-500 pulse-glow`}
        />
      )}
      {!animated && <div className={`w-3 h-3 rounded-full bg-${color}-500`} />}
      <span className={`text-${color}-400`}>{label}</span>
    </motion.div>
  )
}
