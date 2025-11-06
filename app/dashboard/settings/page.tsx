"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { onAuthStateChanged, signOut } from "@/lib/firebase"
import { Sidebar } from "@/components/dashboard/sidebar"
import { motion } from "framer-motion"
import { ArrowLeft, Bell, Lock, User, Save, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("account")
  const [user, setUser] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "",
    phone: "+91 9876543210",
    companyName: "ParkFlow Systems",
  })
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    dailyReport: true,
  })

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push("/login")
      } else {
        setUser(currentUser)
        setFormData((prev) => ({
          ...prev,
          email: currentUser.email || "",
        }))
      }
    })

    return () => unsubscribe()
  }, [router])

  const handleLogout = async () => {
    await signOut()
    router.push("/login")
  }

  const tabs = [
    { id: "account", label: "Account", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
  ]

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
          <div className="flex items-center gap-4 max-w-7xl mx-auto">
            <Link href="/dashboard" className="p-2 hover:bg-white/10 rounded-lg transition-all">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Settings</h1>
              <p className="text-muted-foreground">Manage your account and preferences</p>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Tabs */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
              <div className="glass rounded-lg border border-white/10 p-2 space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id ? "glass bg-white/10 border border-amber-500/50" : "hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>

            {/* Tab Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3"
            >
              {/* Account Tab */}
              {activeTab === "account" && (
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass rounded-lg border border-white/10 p-6"
                  >
                    <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Email Address</label>
                        <input
                          type="email"
                          value={formData.email}
                          disabled
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 opacity-50 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Company Name</label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors"
                      >
                        <Save className="w-4 h-4" />
                        Save Changes
                      </motion.button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass rounded-lg border border-white/10 p-6"
                  >
                    <h2 className="text-xl font-semibold mb-4">Danger Zone</h2>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleLogout}
                      className="w-full px-6 py-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg font-medium hover:bg-red-500/30 transition-colors"
                    >
                      Sign Out
                    </motion.button>
                  </motion.div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === "notifications" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-lg border border-white/10 p-6"
                >
                  <h2 className="text-xl font-semibold mb-6">Notification Preferences</h2>
                  <div className="space-y-4">
                    {[
                      {
                        key: "emailNotifications",
                        label: "Email Notifications",
                        desc: "Receive parking alerts via email",
                      },
                      { key: "smsNotifications", label: "SMS Notifications", desc: "Receive parking alerts via SMS" },
                      {
                        key: "pushNotifications",
                        label: "Push Notifications",
                        desc: "Receive real-time push notifications",
                      },
                      { key: "dailyReport", label: "Daily Report", desc: "Get daily parking summary report" },
                    ].map((setting) => (
                      <motion.div
                        key={setting.key}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center justify-between p-4 glass rounded-lg border border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <div>
                          <p className="font-medium">{setting.label}</p>
                          <p className="text-sm text-muted-foreground">{setting.desc}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={notificationSettings[setting.key as keyof typeof notificationSettings]}
                          onChange={(e) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              [setting.key]: e.target.checked,
                            })
                          }
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                      </motion.div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors mt-6"
                  >
                    <Save className="w-4 h-4" />
                    Save Preferences
                  </motion.button>
                </motion.div>
              )}

              {/* Security Tab */}
              {activeTab === "security" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <div className="glass rounded-lg border border-white/10 p-6">
                    <h2 className="text-xl font-semibold mb-6">Change Password</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Current Password</label>
                        <input
                          type="password"
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">New Password</label>
                        <input
                          type="password"
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Confirm Password</label>
                        <input
                          type="password"
                          className="w-full px-4 py-2 glass rounded-lg border border-white/10 bg-white/5 focus:border-amber-500/50 outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors mt-6"
                    >
                      <Save className="w-4 h-4" />
                      Update Password
                    </motion.button>
                  </div>

                  <div className="glass rounded-lg border border-blue-500/30 bg-blue-500/10 p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-blue-400 mb-1">Security Tips</h3>
                        <ul className="text-sm text-blue-300/80 space-y-1">
                          <li>• Use a strong, unique password</li>
                          <li>• Change your password regularly</li>
                          <li>• Never share your credentials</li>
                          <li>• Enable two-factor authentication when available</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
