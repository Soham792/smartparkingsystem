"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged } from "@/lib/firebase"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Analytics } from "@/components/dashboard/analytics"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AnalyticsPage() {
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((user) => {
      if (!user) {
        router.push("/login")
      }
    })

    return () => unsubscribe()
  }, [router])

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
                <h1 className="text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground">Real-time parking metrics and insights</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Analytics content */}
        <div className="p-6 max-w-7xl mx-auto">
          <Analytics />
        </div>
      </div>
    </div>
  )
}
