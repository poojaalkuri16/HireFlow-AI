'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { MapPin, DollarSign, Briefcase, Trash2, BookmarkIcon } from 'lucide-react'

const savedJobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$150K - $200K',
    type: 'Full-time',
    remote: 'Remote',
  },
  {
    id: 2,
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    salary: '$100K - $140K',
    type: 'Full-time',
    remote: 'Hybrid',
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    salary: '$120K - $160K',
    type: 'Full-time',
    remote: 'Remote',
  },
]

export default function SavedJobsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== 'candidate') {
    router.push('/login')
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                <BookmarkIcon className="h-8 w-8 text-primary" />
                Saved Jobs
              </h1>
              <p className="text-muted-foreground mt-1">Your bookmarked opportunities</p>
            </div>
            <Link href="/candidate/dashboard" className="text-primary hover:text-primary/80">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        {savedJobs.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {savedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-lg border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <Link href={`/careers/${job.id}`} className="block">
                      <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground mt-1">{job.company}</p>
                    </Link>

                    <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.remote}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/careers/${job.id}/apply`}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all font-medium"
                    >
                      Apply Now
                    </Link>
                    <button className="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-all">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center py-16"
          >
            <BookmarkIcon className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No saved jobs yet</h2>
            <p className="text-muted-foreground mb-6">Start bookmarking jobs to save them for later</p>
            <Link href="/careers" className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:shadow-lg">
              Browse Jobs
            </Link>
          </motion.div>
        )}
      </main>
    </div>
  )
}
