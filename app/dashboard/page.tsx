"use client"

import { useEffect, useState, createContext, useContext } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged } from "@/lib/firebase"
import { Sidebar } from "@/components/dashboard/sidebar"
import { DeviceInfo } from "@/components/dashboard/device-info"
import { SystemInfo } from "@/components/dashboard/system-info"
import { Occupancy } from "@/components/dashboard/occupancy"
import { HistoryTable } from "@/components/dashboard/history-table"
import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"

const ThemeContext = createContext<{ isDark: boolean; setIsDark: (v: boolean) => void } | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        setLoading(false)
      } else {
        router.push("/login")
      }
    })

    return () => unsubscribe()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <div className={`min-h-screen transition-colors duration-300 ${isDark ? "dark" : ""}`}>
        <div className="bg-background">
          <Sidebar isOpen={true} />

          {/* Main content */}
          <div className="lg:ml-64">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky top-0 z-30 glass backdrop-blur-md border-b border-white/10 p-6"
            >
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                  <h1 className="text-3xl font-bold">Dashboard</h1>
                  <p className="text-muted-foreground">Welcome back, {user?.email?.split("@")[0]}!</p>
                </motion.div>
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsDark(!isDark)}
                  className="p-3 glass rounded-lg hover:bg-white/10 transition-all glow"
                >
                  {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-blue-500" />}
                </motion.button>
              </div>
            </motion.div>

            {/* Dashboard content */}
            <div className="p-6 max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  <DeviceInfo />
                  <SystemInfo />
                </div>

                <Occupancy />
                <div className="mt-6">
                  <HistoryTable />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  )
}
