"use client"

import { motion } from "framer-motion"
import { Activity, Zap } from "lucide-react"
import { useRealtimeValue } from "@/hooks/use-realtime"

export function SystemInfo() {
  const { data } = useRealtimeValue<{ system?: { wifiSignal?: number; lastUpdate?: string } }>("/")
  const wifiStrength = Math.max(0, Math.min(100, Number(data?.system?.wifiSignal ?? 0)))
  const lastUpdate = data?.system?.lastUpdate || "—"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="glass rounded-xl p-6 border border-white/10"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Activity className="w-5 h-5 text-blue-500" />
        System Info
      </h3>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Last Update</p>
          <p className="font-mono text-foreground">{lastUpdate}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-2">WiFi Signal Strength</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-input rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${wifiStrength}%` }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
              />
            </div>
            <span className="text-sm font-semibold">{wifiStrength}%</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-3">
          <div className="flex items-center gap-2 text-sm text-blue-300">
            <Zap className="w-4 h-4" />
            System running optimally
          </div>
        </div>
      </div>
    </motion.div>
  )
}
