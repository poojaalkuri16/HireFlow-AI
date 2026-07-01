'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { CheckCircle, XCircle, Clock, Eye } from 'lucide-react'

const applications = [
  {
    id: 1,
    candidateName: 'Alice Johnson',
    position: 'Senior Frontend Engineer',
    status: 'reviewing',
    appliedDate: 'Today',
    rating: 4.5,
  },
  {
    id: 2,
    candidateName: 'Bob Smith',
    position: 'Senior Frontend Engineer',
    status: 'interview',
    appliedDate: '2 days ago',
    rating: 4.8,
  },
  {
    id: 3,
    candidateName: 'Carol Davis',
    position: 'Product Manager',
    status: 'reviewing',
    appliedDate: '1 day ago',
    rating: 4.2,
  },
  {
    id: 4,
    candidateName: 'David Wilson',
    position: 'Data Scientist',
    status: 'rejected',
    appliedDate: '5 days ago',
    rating: 2.8,
  },
  {
    id: 5,
    candidateName: 'Eva Martinez',
    position: 'Senior Frontend Engineer',
    status: 'offer',
    appliedDate: '1 week ago',
    rating: 4.9,
  },
]

export default function RecruiterApplicationsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== 'recruiter') {
    router.push('/login')
    return null
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'reviewing':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'interview':
        return <Eye className="h-5 w-5 text-blue-500" />
      case 'offer':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewing':
        return 'bg-yellow-500/10 text-yellow-600'
      case 'interview':
        return 'bg-blue-500/10 text-blue-600'
      case 'offer':
        return 'bg-green-500/10 text-green-600'
      case 'rejected':
        return 'bg-red-500/10 text-red-600'
      default:
        return 'bg-gray-500/10 text-gray-600'
    }
  }

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Applications</h1>
            <p className="text-muted-foreground mt-1">Review and manage candidate applications</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="space-y-4">
          {applications.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{app.candidateName}</h3>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${i < Math.floor(app.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground">{app.position}</p>
                  <p className="text-xs text-muted-foreground mt-2">{app.appliedDate}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 ${getStatusColor(app.status)}`}>
                    {getStatusIcon(app.status)}
                    {getStatusLabel(app.status)}
                  </div>

                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all text-sm font-medium">
                    Review
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}
