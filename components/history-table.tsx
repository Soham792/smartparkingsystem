"use client"

import { motion } from "framer-motion"
import { Clock } from "lucide-react"

export function HistoryTable() {
  const history = [
    { id: 1, type: "Sedan", start: "09:30 AM", end: "11:45 AM", duration: "2h 15m", amount: "₹67.50" },
    { id: 2, type: "SUV", start: "08:00 AM", end: "10:30 AM", duration: "2h 30m", amount: "₹75.00" },
    { id: 3, type: "Compact", start: "07:15 AM", end: "09:00 AM", duration: "1h 45m", amount: "₹52.50" },
    { id: 4, type: "Sedan", start: "Yesterday 05:30 PM", end: "08:00 PM", duration: "2h 30m", amount: "₹75.00" },
    { id: 5, type: "Truck", start: "Yesterday 03:00 PM", end: "06:15 PM", duration: "3h 15m", amount: "₹97.50" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="glass rounded-xl p-6 border border-white/10 col-span-full"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-blue-500" />
        Parking History (Last 10)
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Vehicle Type</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Start Time</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">End Time</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Duration</th>
              <th className="text-right py-3 px-4 text-muted-foreground font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + idx * 0.02 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
                    {item.type}
                  </span>
                </td>
                <td className="py-3 px-4 text-foreground">{item.start}</td>
                <td className="py-3 px-4 text-foreground">{item.end}</td>
                <td className="py-3 px-4 text-foreground font-mono">{item.duration}</td>
                <td className="py-3 px-4 text-right font-mono text-green-400">{item.amount}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
