'use client'

import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth-context'
import {
  Briefcase,
  CheckCircle,
  Clock,
  TrendingUp,
} from 'lucide-react'

const stats = [
  {
    label: 'Jobs Applied',
    value: 12,
    icon: Briefcase,
    color: 'from-accent to-secondary',
  },
  {
    label: 'Under Review',
    value: 5,
    icon: Clock,
    color: 'from-amber-500 to-orange-500',
  },
  {
    label: 'Interviews',
    value: 2,
    icon: CheckCircle,
    color: 'from-green-500 to-emerald-500',
  },
  {
    label: 'Profile Strength',
    value: '85%',
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500',
  },
]

const recentApplications = [
  {
    id: 1,
    company: 'TechCorp',
    position: 'Senior Frontend Engineer',
    status: 'under_review',
    appliedDate: '2 days ago',
  },
  {
    id: 2,
    company: 'StartupHub',
    position: 'Full Stack Developer',
    status: 'interview',
    appliedDate: '5 days ago',
  },
  {
    id: 3,
    company: 'Global Solutions',
    position: 'React Developer',
    status: 'accepted',
    appliedDate: '1 week ago',
  },
]

export default function CandidateDashboard() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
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
            Here&apos;s your job search progress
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

        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card-premium p-6"
        >
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Recent Applications
          </h2>

          <div className="space-y-4">
            {recentApplications.map((app, i) => (
              <motion.div
                key={app.id}
                className="glass group flex items-center justify-between p-4 cursor-pointer"
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                    {app.position}
                  </h3>
                  <p className="text-sm text-foreground/60">{app.company}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      app.status === 'accepted'
                        ? 'bg-green-500/20 text-green-300'
                        : app.status === 'interview'
                        ? 'bg-blue-500/20 text-blue-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {app.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-foreground/40">{app.appliedDate}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex gap-4"
        >
          <motion.button
            className="rounded-lg bg-gradient-to-r from-accent to-secondary px-6 py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Browse Jobs
          </motion.button>
          <motion.button
            className="rounded-lg border border-accent/30 px-6 py-3 font-semibold text-foreground transition-smooth hover:bg-accent/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Update Profile
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
