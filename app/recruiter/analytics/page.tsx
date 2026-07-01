'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'

const timeToHireData = [
  { week: 'Week 1', days: 28 },
  { week: 'Week 2', days: 24 },
  { week: 'Week 3', days: 21 },
  { week: 'Week 4', days: 19 },
  { week: 'Week 5', days: 18 },
  { week: 'Week 6', days: 16 },
]

const sourceData = [
  { source: 'Job Boards', applications: 450 },
  { source: 'Referrals', applications: 280 },
  { source: 'LinkedIn', applications: 620 },
  { source: 'Direct', applications: 190 },
  { source: 'AI Matching', applications: 320 },
]

const qualityMetricsData = [
  { month: 'Jan', offers: 4, acceptanceRate: 75 },
  { month: 'Feb', offers: 6, acceptanceRate: 83 },
  { month: 'Mar', offers: 8, acceptanceRate: 88 },
  { month: 'Apr', offers: 5, acceptanceRate: 80 },
  { month: 'May', offers: 9, acceptanceRate: 89 },
  { month: 'Jun', offers: 8, acceptanceRate: 87 },
]

export default function AnalyticsPage() {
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
            <span className="gradient-text">Analytics</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Deep insights into your hiring process
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-6 md:grid-cols-4 mb-8"
        >
          {[
            { label: 'Avg Time to Hire', value: '16 days', trend: '-20%' },
            { label: 'Offer Acceptance', value: '87%', trend: '+5%' },
            { label: 'Cost per Hire', value: '$2,400', trend: '-15%' },
            { label: 'Quality Score', value: '9.2/10', trend: '+0.5' },
          ].map((metric, i) => (
            <motion.div
              key={i}
              className="card-premium p-6"
              whileHover={{ translateY: -4 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="text-sm text-foreground/60">{metric.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-3xl font-bold gradient-text">{metric.value}</p>
                <span className="text-sm font-semibold text-green-400">
                  {metric.trend}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid gap-8 mb-8"
        >
          {/* Time to Hire Trend */}
          <motion.div
            className="card-premium p-6"
            whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
          >
            <h2 className="mb-6 text-xl font-bold text-foreground">
              Time to Hire Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={timeToHireData}>
                <defs>
                  <linearGradient id="colorDays" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
                <Area
                  type="monotone"
                  dataKey="days"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorDays)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Application Sources */}
            <motion.div
              className="card-premium p-6"
              whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
            >
              <h2 className="mb-6 text-xl font-bold text-foreground">
                Application Sources
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={sourceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="source" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="applications" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Quality Metrics */}
            <motion.div
              className="card-premium p-6"
              whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
            >
              <h2 className="mb-6 text-xl font-bold text-foreground">
                Quality Metrics
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={qualityMetricsData}>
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
                    dataKey="offers"
                    stroke="#8b5cf6"
                    dot={{ fill: '#8b5cf6' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="acceptanceRate"
                    stroke="#06b6d4"
                    dot={{ fill: '#06b6d4' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card-premium p-6"
        >
          <h2 className="mb-4 text-xl font-bold text-foreground">
            AI-Powered Insights
          </h2>
          <ul className="space-y-3 text-foreground/70">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-accent flex-shrink-0" />
              LinkedIn is your top-performing source with 620 applications this month
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-secondary flex-shrink-0" />
              Your time-to-hire has improved by 20% over the last 6 weeks
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-accent flex-shrink-0" />
              AI-matched candidates have 23% higher acceptance rates
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
