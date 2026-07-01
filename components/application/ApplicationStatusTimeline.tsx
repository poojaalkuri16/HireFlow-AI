'use client'

import { motion } from 'framer-motion'
import { Check, Clock, X, Briefcase, FileText, Brain, User, Calendar, Award, Building2 } from 'lucide-react'

export type ApplicationStatus =
  | 'Applied'
  | 'Resume Uploaded'
  | 'ATS Parsing'
  | 'ATS Score Generated'
  | 'Recruiter Review'
  | 'Interview Scheduled'
  | 'Offer Released'
  | 'Rejected'
  | 'Hired'

interface StatusStep {
  status: ApplicationStatus
  icon: React.ReactNode
  label: string
}

const statusSteps: StatusStep[] = [
  { status: 'Applied', icon: <Briefcase className="h-4 w-4" />, label: 'Applied' },
  { status: 'Resume Uploaded', icon: <FileText className="h-4 w-4" />, label: 'Resume Uploaded' },
  { status: 'ATS Parsing', icon: <Brain className="h-4 w-4" />, label: 'ATS Parsing' },
  { status: 'ATS Score Generated', icon: <Award className="h-4 w-4" />, label: 'ATS Score Generated' },
  { status: 'Recruiter Review', icon: <User className="h-4 w-4" />, label: 'Recruiter Review' },
  { status: 'Interview Scheduled', icon: <Calendar className="h-4 w-4" />, label: 'Interview Scheduled' },
  { status: 'Offer Released', icon: <Building2 className="h-4 w-4" />, label: 'Offer Released' },
  { status: 'Hired', icon: <Check className="h-4 w-4" />, label: 'Hired' },
]

interface ApplicationStatusTimelineProps {
  currentStatus: ApplicationStatus
  rejected?: boolean
}

export default function ApplicationStatusTimeline({
  currentStatus,
  rejected = false,
}: ApplicationStatusTimelineProps) {
  const currentIndex = statusSteps.findIndex((step) => step.status === currentStatus)
  const isRejected = rejected

  const getStatusColor = (index: number) => {
    if (isRejected && index > currentIndex) return 'bg-red-500/20 text-red-400 border-red-500/30'
    if (index < currentIndex) return 'bg-green-500/20 text-green-400 border-green-500/30'
    if (index === currentIndex) return 'bg-accent/20 text-accent border-accent/50'
    return 'bg-white/5 text-foreground/40 border-white/10'
  }

  const getLineColor = (index: number) => {
    if (isRejected && index >= currentIndex) return 'bg-red-500/20'
    if (index < currentIndex) return 'bg-green-500/40'
    return 'bg-white/10'
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Application Timeline</h3>
      
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[19px] top-0 h-full w-0.5 bg-white/10" />
        
        <div className="space-y-6">
          {statusSteps.map((step, index) => {
            const isCompleted = index < currentIndex
            const isCurrent = index === currentIndex
            const isPending = index > currentIndex
            const isRejectedStep = isRejected && index > currentIndex

            return (
              <motion.div
                key={step.status}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative flex items-start gap-4"
              >
                {/* Status icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.1 }}
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 ${getStatusColor(index)}`}
                >
                  {isRejectedStep ? (
                    <X className="h-4 w-4" />
                  ) : isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : isCurrent ? (
                    step.icon
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                </motion.div>

                {/* Status label */}
                <div className="flex-1 pt-1">
                  <p
                    className={`font-medium ${
                      isRejectedStep
                        ? 'text-red-400'
                        : isCompleted
                        ? 'text-green-400'
                        : isCurrent
                        ? 'text-accent'
                        : 'text-foreground/40'
                    }`}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                      className="mt-1 text-sm text-foreground/60"
                    >
                      In progress
                    </motion.p>
                  )}
                  {isPending && !isRejected && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                      className="mt-1 text-sm text-foreground/40"
                    >
                      Pending
                    </motion.p>
                  )}
                  {isRejectedStep && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                      className="mt-1 text-sm text-red-400/60"
                    >
                      Application rejected
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
