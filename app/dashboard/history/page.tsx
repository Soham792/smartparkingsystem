"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged } from "@/lib/firebase"
import { useRealtimeValue } from "@/hooks/use-realtime"
import { Sidebar } from "@/components/dashboard/sidebar"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Filter, Search } from "lucide-react"
import Link from "next/link"

export default function HistoryPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const { data } = useRealtimeValue<{ parking?: { history?: { sessions?: Record<string, any> } } }>("/")

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((user) => {
      if (!user) {
        router.push("/login")
      }
    })

    return () => unsubscribe()
  }, [router])

  const historyData = Object.values(data?.parking?.history?.sessions || {}).map((s: any, idx) => {
    const amount = s.cost != null ? `₹${Number(s.cost).toFixed(2)}` : "₹0.00"
    const duration = s.durationSeconds != null ? `${Math.floor(s.durationSeconds / 3600)}h ${Math.floor((s.durationSeconds % 3600) / 60)}m` : "0m"
    return {
      id: idx + 1,
      date: s.startTime?.split(" ")[0] || "",
      type: s.vehicleType || "UNKNOWN",
      startTime: s.startTime?.split(" ")[1] || "",
      endTime: s.endTime?.split(" ")[1] || "",
      duration,
      amount,
      slot: s.slot || "—",
    }
  })

  const filteredData = historyData.filter((record) => {
    const matchesSearch =
      record.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.slot.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === "all" || record.type === filterType

    return matchesSearch && matchesFilter
  })

  const totalRevenue = filteredData.reduce((sum, record) => {
    return sum + Number.parseFloat(record.amount.replace("₹", ""))
  }, 0)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={true} />

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-30 glass backdrop-blur-md border-b border-white/10 p-6"
        >
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold">Parking History</h1>
                <p className="text-muted-foreground">View all parking sessions and records</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10 hover:bg-white/5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.1 }}>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-lg p-4 border border-white/10"
              >
                <p className="text-sm text-muted-foreground mb-1">Total Sessions</p>
                <p className="text-2xl font-bold">{filteredData.length}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="glass rounded-lg p-4 border border-white/10"
              >
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-green-400">₹{totalRevenue.toFixed(2)}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass rounded-lg p-4 border border-white/10"
              >
                <p className="text-sm text-muted-foreground mb-1">Average Duration</p>
                <p className="text-2xl font-bold">2h 20m</p>
              </motion.div>
            </div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass rounded-lg p-4 border border-white/10 mb-6"
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search by vehicle type or slot..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                  />
                </div>
                <div className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-transparent outline-none text-foreground cursor-pointer"
                  >
                    <option value="all">All Vehicles</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Compact">Compact</option>
                    <option value="Truck">Truck</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* History Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-lg border border-white/10 overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Date</th>
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Vehicle</th>
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Slot</th>
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Start Time</th>
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">End Time</th>
                      <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Duration</th>
                      <th className="text-right py-4 px-6 text-muted-foreground font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((record, idx) => (
                      <motion.tr
                        key={record.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 + idx * 0.02 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-6 text-foreground">{record.date}</td>
                        <td className="py-4 px-6">
                          <span className="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
                            {record.type}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-foreground font-mono">{record.slot}</td>
                        <td className="py-4 px-6 text-foreground">{record.startTime}</td>
                        <td className="py-4 px-6 text-foreground">{record.endTime}</td>
                        <td className="py-4 px-6 text-foreground font-mono">{record.duration}</td>
                        <td className="py-4 px-6 text-right font-mono text-green-400 font-semibold">{record.amount}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
