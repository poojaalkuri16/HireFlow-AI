'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'
import { X, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'

interface ApplicationConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  job: {
    title: string
    company: string
    location: string
    type: string
  }
}

export default function ApplicationConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  job,
}: ApplicationConfirmationModalProps) {
  const { calculateCompletion, getMissingFields, profileData } = useProfile()
  const completion = calculateCompletion()
  const missingFields = getMissingFields()
  const isComplete = completion === 100

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2"
          >
            <div className="card-premium p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">
                  {isComplete ? 'Confirm Application' : 'Complete Your Profile'}
                </h2>
                <motion.button
                  onClick={onClose}
                  className="rounded-lg p-2 text-foreground/60 transition-colors hover:bg-white/10 hover:text-foreground"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              {isComplete ? (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-white/5 p-4">
                      <div>
                        <p className="text-sm text-foreground/60">Position</p>
                        <p className="font-semibold text-foreground">{job.title}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-foreground/40" />
                      <div className="text-right">
                        <p className="text-sm text-foreground/60">Company</p>
                        <p className="font-semibold text-foreground">{job.company}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-white/5 p-4">
                        <p className="text-sm text-foreground/60">Location</p>
                        <p className="font-medium text-foreground">{job.location}</p>
                      </div>
                      <div className="rounded-lg bg-white/5 p-4">
                        <p className="text-sm text-foreground/60">Employment Type</p>
                        <p className="font-medium text-foreground">{job.type}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-foreground/60">Resume Status</p>
                      <div className="flex items-center gap-2 text-sm font-medium text-green-400">
                        <CheckCircle className="h-4 w-4" />
                        Uploaded
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-foreground/60">Profile Completion</p>
                      <div className="flex items-center gap-2 text-sm font-medium text-accent">
                        <CheckCircle className="h-4 w-4" />
                        {completion}%
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      onClick={onClose}
                      className="flex-1 rounded-lg border border-accent/30 px-6 py-3 font-semibold text-foreground transition-smooth hover:bg-accent/10"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      onClick={handleConfirm}
                      className="flex-1 rounded-lg bg-gradient-to-r from-accent to-secondary py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Submit Application
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 rounded-lg bg-amber-500/10 p-4">
                    <AlertCircle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        Profile Incomplete
                      </p>
                      <p className="mt-1 text-sm text-foreground/60">
                        Complete your profile before applying for jobs to increase your chances of getting hired.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground/60">
                      Missing Information:
                    </p>
                    <div className="space-y-2">
                      {missingFields.map((field, idx) => (
                        <motion.div
                          key={field}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: idx * 0.05 }}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-red-400" />
                          {field}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    onClick={() => {
                      onClose()
                      window.location.href = '/candidate/profile'
                    }}
                    className="w-full rounded-lg bg-gradient-to-r from-accent to-secondary py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Go To Profile
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
