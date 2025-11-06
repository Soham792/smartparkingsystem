"use client"

import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

export function Analytics() {
  const vehicleDistribution = [
    { name: "Sedan", value: 45, fill: "oklch(0.6 0.35 35)" },
    { name: "SUV", value: 30, fill: "oklch(0.45 0.3 260)" },
    { name: "Compact", value: 15, fill: "oklch(0.5 0.3 200)" },
    { name: "Truck", value: 10, fill: "oklch(0.65 0.3 40)" },
  ]

  const weeklyData = [
    { day: "Mon", duration: 145, vehicles: 32 },
    { day: "Tue", duration: 158, vehicles: 38 },
    { day: "Wed", duration: 142, vehicles: 35 },
    { day: "Thu", duration: 169, vehicles: 42 },
    { day: "Fri", duration: 182, vehicles: 45 },
    { day: "Sat", duration: 195, vehicles: 48 },
    { day: "Sun", duration: 165, vehicles: 40 },
  ]

  const monthlyData = [
    { week: "Week 1", revenue: 2400, vehicles: 240 },
    { week: "Week 2", revenue: 2800, vehicles: 280 },
    { week: "Week 3", revenue: 3200, vehicles: 320 },
    { week: "Week 4", revenue: 3800, vehicles: 380 },
  ]

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Total Vehicles Today", value: "342", change: "+12%", icon: TrendingUp, color: "amber" },
          { label: "Average Duration", value: "2h 15m", change: "+5%", icon: TrendingUp, color: "blue" },
          { label: "Revenue Today", value: "₹8,550", change: "+18%", icon: TrendingUp, color: "green" },
          { label: "Occupancy Rate", value: "87%", change: "-3%", icon: TrendingDown, color: "purple" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + idx * 0.05 }}
            className="glass rounded-lg p-4 border border-white/10"
          >
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p
                  className={`text-xs mt-1 flex items-center gap-1 ${stat.icon === TrendingDown ? "text-red-400" : "text-green-400"}`}
                >
                  <stat.icon className="w-3 h-3" />
                  {stat.change}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vehicle Type Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass rounded-xl p-6 border border-white/10"
        >
          <h3 className="text-lg font-semibold mb-4">Vehicle Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={vehicleDistribution}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
              >
                {vehicleDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.95)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Weekly Duration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-6 border border-white/10"
        >
          <h3 className="text-lg font-semibold mb-4">Weekly Average Duration</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis dataKey="day" stroke="rgba(255, 255, 255, 0.5)" />
              <YAxis stroke="rgba(255, 255, 255, 0.5)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.95)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Line
                type="monotone"
                dataKey="duration"
                stroke="rgb(255, 165, 0)"
                dot={{ fill: "rgb(255, 165, 0)", r: 4 }}
                activeDot={{ r: 6 }}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Monthly Revenue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="glass rounded-xl p-6 border border-white/10"
      >
        <h3 className="text-lg font-semibold mb-4">Monthly Revenue & Vehicles</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="week" stroke="rgba(255, 255, 255, 0.5)" />
            <YAxis stroke="rgba(255, 255, 255, 0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                color: "#ffffff",
              }}
            />
            <Legend />
            <Bar dataKey="revenue" fill="rgb(255, 165, 0)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="vehicles" fill="rgb(100, 150, 255)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
