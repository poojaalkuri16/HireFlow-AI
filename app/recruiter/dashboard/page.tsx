'use client'

import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth-context'
import {
  Briefcase,
  Users,
  TrendingUp,
  Clock,
} from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const stats = [
  {
    label: 'Active Job Listings',
    value: 24,
    icon: Briefcase,
    color: 'from-accent to-secondary',
  },
  {
    label: 'Total Candidates',
    value: 1240,
    icon: Users,
    color: 'from-green-500 to-emerald-500',
  },
  {
    label: 'Interviews Scheduled',
    value: 18,
    icon: Clock,
    color: 'from-amber-500 to-orange-500',
  },
  {
    label: 'Hires This Month',
    value: 8,
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500',
  },
]

const hiringFunnelData = [
  { stage: 'Applications', value: 1240 },
  { stage: 'Screened', value: 320 },
  { stage: 'Interviewed', value: 85 },
  { stage: 'Offers', value: 22 },
  { stage: 'Hired', value: 8 },
]

const performanceData = [
  { month: 'Jan', hires: 4, applications: 320 },
  { month: 'Feb', hires: 6, applications: 410 },
  { month: 'Mar', hires: 8, applications: 520 },
  { month: 'Apr', hires: 5, applications: 380 },
  { month: 'May', hires: 9, applications: 650 },
  { month: 'Jun', hires: 8, applications: 540 },
]

const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']

export default function RecruiterDashboard() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground">
            Welcome back, <span className="gradient-text">{user?.name}!</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Here&apos;s your hiring dashboard
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                className="card-premium p-6 cursor-pointer group"
                whileHover={{ translateY: -8 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-foreground/60">{stat.label}</p>
                    <p className="mt-2 text-3xl font-bold text-foreground">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`rounded-lg bg-gradient-to-br ${stat.color} p-3 glow-accent`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Charts Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid gap-8 lg:grid-cols-2"
        >
          {/* Hiring Funnel */}
          <motion.div
            className="card-premium p-6"
            whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
          >
            <h2 className="mb-6 text-xl font-bold text-foreground">
              Hiring Funnel
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hiringFunnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="stage" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Performance Trend */}
          <motion.div
            className="card-premium p-6"
            whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
          >
            <h2 className="mb-6 text-xl font-bold text-foreground">
              Performance Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="hires"
                  stroke="#8b5cf6"
                  dot={{ fill: '#8b5cf6' }}
                />
                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#06b6d4"
                  dot={{ fill: '#06b6d4' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>

        {/* Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 card-premium p-6"
        >
          <h2 className="mb-6 text-xl font-bold text-foreground">
            Candidate Status Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={hiringFunnelData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ stage, value }) => `${stage}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {hiringFunnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  )
}
