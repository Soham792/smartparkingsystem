"use client"

import { motion } from "framer-motion"
import { Car, Clock, DollarSign } from "lucide-react"
import { useEffect, useState } from "react"

interface Vehicle {
  id: string
  type: string
  startTime: Date
  amount: number
}

export function Occupancy() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  useEffect(() => {
    setVehicles([
      {
        id: "1",
        type: "Sedan",
        startTime: new Date(Date.now() - 45 * 60000),
        amount: 22.5,
      },
      {
        id: "2",
        type: "SUV",
        startTime: new Date(Date.now() - 15 * 60000),
        amount: 7.5,
      },
    ])
  }, [])

  const formatTime = (date: Date) => {
    const diff = Date.now() - date.getTime()
    const mins = Math.floor(diff / 60000)
    return `${mins}m`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass rounded-xl p-6 border border-white/10 col-span-full"
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Car className="w-5 h-5 text-amber-500" />
        Current Occupancy
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((vehicle, idx) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 + idx * 0.05 }}
            className="glass-light rounded-lg p-4 border border-amber-500/20"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground">Vehicle Type</p>
                <p className="font-semibold text-amber-400">{vehicle.type}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Car className="w-5 h-5 text-amber-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-mono">{formatTime(vehicle.startTime)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="text-sm font-mono">₹{vehicle.amount.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
