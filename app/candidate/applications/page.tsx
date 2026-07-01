'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import ApplicationCard from '@/components/application/ApplicationCard'
import { ApplicationStatus } from '@/components/application/ApplicationStatusTimeline'

interface Application {
  id: string
  jobTitle: string
  company: string
  location: string
  employmentType: string
  appliedDate: string
  currentStatus: ApplicationStatus
  rejected?: boolean
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])

  useEffect(() => {
    // Load applications from localStorage (mock data)
    const storedApplications = localStorage.getItem('applications')
    if (storedApplications) {
      setApplications(JSON.parse(storedApplications))
    } else {
      // Default mock applications
      const mockApplications: Application[] = [
        {
          id: '1',
          jobTitle: 'Senior Frontend Engineer',
          company: 'TechCorp',
          location: 'San Francisco, CA',
          employmentType: 'Full-time',
          appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          currentStatus: 'Recruiter Review',
          rejected: false,
        },
        {
          id: '2',
          jobTitle: 'Full Stack Developer',
          company: 'StartupHub',
          location: 'Remote',
          employmentType: 'Full-time',
          appliedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          currentStatus: 'Interview Scheduled',
          rejected: false,
        },
        {
          id: '3',
          jobTitle: 'React Developer',
          company: 'Global Solutions',
          location: 'New York, NY',
          employmentType: 'Full-time',
          appliedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          currentStatus: 'Offer Released',
          rejected: false,
        },
        {
          id: '4',
          jobTitle: 'Lead Frontend Engineer',
          company: 'InnovateLabs',
          location: 'Austin, TX',
          employmentType: 'Full-time',
          appliedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          currentStatus: 'Rejected',
          rejected: true,
        },
      ]
      setApplications(mockApplications)
      localStorage.setItem('applications', JSON.stringify(mockApplications))
    }
  }, [])

  const stats = {
    total: applications.length,
    underReview: applications.filter((app) => 
      ['Recruiter Review', 'ATS Parsing', 'ATS Score Generated'].includes(app.currentStatus)
    ).length,
    interviews: applications.filter((app) => app.currentStatus === 'Interview Scheduled').length,
    offers: applications.filter((app) => ['Offer Released', 'Hired'].includes(app.currentStatus)).length,
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground">
            Your <span className="gradient-text">Applications</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Track your job applications and their status
          </p>
        </motion.div>

        {/* Applications list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          {applications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card-premium p-12 text-center"
            >
              <p className="text-lg text-foreground/60">No applications yet</p>
              <p className="mt-2 text-sm text-foreground/40">
                Start applying for jobs to track your progress here
              </p>
            </motion.div>
          ) : (
            applications.map((app, i) => (
              <ApplicationCard
                key={app.id}
                id={app.id}
                jobTitle={app.jobTitle}
                company={app.company}
                location={app.location}
                employmentType={app.employmentType}
                appliedDate={app.appliedDate}
                currentStatus={app.currentStatus}
                rejected={app.rejected}
              />
            ))
          )}
        </motion.div>

        {/* Stats */}
        {applications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 grid grid-cols-4 gap-4"
          >
            {[
              { label: 'Total Applied', value: stats.total },
              { label: 'Under Review', value: stats.underReview },
              { label: 'Interviews', value: stats.interviews },
              { label: 'Offers', value: stats.offers },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="glass rounded-lg p-4 text-center"
                whileHover={{ translateY: -2 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                <p className="mt-1 text-xs text-foreground/60">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
