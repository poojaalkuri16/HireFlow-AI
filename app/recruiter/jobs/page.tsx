'use client'

import { motion } from 'framer-motion'
import { Plus, Briefcase, Users, TrendingUp } from 'lucide-react'

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    status: 'active',
    applications: 145,
    views: 1240,
    posted: '5 days ago',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    department: 'Engineering',
    status: 'active',
    applications: 98,
    views: 890,
    posted: '2 weeks ago',
  },
  {
    id: 3,
    title: 'Product Manager',
    department: 'Product',
    status: 'draft',
    applications: 0,
    views: 0,
    posted: '1 day ago',
  },
  {
    id: 4,
    title: 'UX Designer',
    department: 'Design',
    status: 'closed',
    applications: 240,
    views: 2100,
    posted: '1 month ago',
  },
]

export default function RecruiterJobsPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold text-foreground">
              Job <span className="gradient-text">Listings</span>
            </h1>
            <p className="mt-2 text-foreground/60">Manage your open positions</p>
          </div>
          <motion.button
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-secondary px-6 py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="h-5 w-5" />
            Post New Job
          </motion.button>
        </motion.div>

        {/* Jobs Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-1"
        >
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              className="card-premium group cursor-pointer p-6"
              whileHover={{ translateY: -4, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-sm text-foreground/60">{job.department}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    job.status === 'active'
                      ? 'bg-green-500/20 text-green-300'
                      : job.status === 'draft'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-gray-500/20 text-gray-300'
                  }`}
                >
                  {job.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/60">Applications</p>
                    <p className="font-bold text-foreground">{job.applications}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-secondary" />
                  <div>
                    <p className="text-xs text-foreground/60">Views</p>
                    <p className="font-bold text-foreground">{job.views}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/60">Posted</p>
                    <p className="font-bold text-foreground text-sm">{job.posted}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
