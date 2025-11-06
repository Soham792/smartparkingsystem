"use client"

import { motion } from "framer-motion"
import { Network } from "lucide-react"

export function DeviceInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass rounded-xl p-6 border border-white/10"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Network className="w-5 h-5 text-amber-500" />
        Device Info
      </h3>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">IP Address</p>
          <p className="font-mono text-foreground">192.168.1.100</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">MAC Address</p>
          <p className="font-mono text-foreground">00:1A:2B:3C:4D:5E</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Device State</p>
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="w-3 h-3 rounded-full bg-emerald-500 pulse-glow"
            />
            <span className="text-emerald-400">Online</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
