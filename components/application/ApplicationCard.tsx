'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ChevronDown, ChevronUp, MapPin, Briefcase } from 'lucide-react'
import ApplicationStatusTimeline, { ApplicationStatus } from './ApplicationStatusTimeline'

interface ApplicationCardProps {
  id: string
  jobTitle: string
  company: string
  location: string
  employmentType: string
  appliedDate: string
  currentStatus: ApplicationStatus
  rejected?: boolean
  onClick?: () => void
}

export default function ApplicationCard({
  id,
  jobTitle,
  company,
  location,
  employmentType,
  appliedDate,
  currentStatus,
  rejected = false,
  onClick,
}: ApplicationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getStatusColor = () => {
    if (rejected) return 'bg-red-500/20 text-red-300'
    switch (currentStatus) {
      case 'Hired':
      case 'Offer Released':
        return 'bg-green-500/20 text-green-300'
      case 'Interview Scheduled':
        return 'bg-blue-500/20 text-blue-300'
      case 'Recruiter Review':
      case 'ATS Score Generated':
        return 'bg-purple-500/20 text-purple-300'
      case 'ATS Parsing':
        return 'bg-amber-500/20 text-amber-300'
      default:
        return 'bg-accent/20 text-accent'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) return 'Today'
    if (diffInDays === 1) return 'Yesterday'
    if (diffInDays < 7) return `${diffInDays} days ago`
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <motion.div
      className="card-premium group cursor-pointer"
      whileHover={{ translateY: -4, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
              {jobTitle}
            </h3>
            <p className="text-lg text-foreground/70">{company}</p>
          </div>
          <span className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${getStatusColor()}`}>
            {currentStatus.replace('_', ' ')}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-foreground/60 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" />
            Applied {formatDate(appliedDate)}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" />
            {location}
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-accent" />
            {employmentType}
          </div>
        </div>

        <motion.button
          onClick={(e) => {
            e.stopPropagation()
            setIsExpanded(!isExpanded)
          }}
          className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExpanded ? (
            <>
              Hide Timeline
              <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              View Timeline
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </motion.button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 pt-6 border-t border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <ApplicationStatusTimeline currentStatus={currentStatus} rejected={rejected} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
