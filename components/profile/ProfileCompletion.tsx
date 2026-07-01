'use client'

import { motion } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'

export default function ProfileCompletion() {
  const { calculateCompletion } = useProfile()
  const completion = calculateCompletion()

  const getCompletionColor = () => {
    if (completion >= 80) return 'from-green-500 to-emerald-500'
    if (completion >= 50) return 'from-amber-500 to-orange-500'
    return 'from-red-500 to-rose-500'
  }

  const getCompletionMessage = () => {
    if (completion === 100) return 'Your profile is complete!'
    if (completion >= 80) return 'Almost there! Just a few more details.'
    if (completion >= 50) return 'Keep going! Add more details to improve visibility.'
    return 'Start building your profile to get better job matches.'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card-premium mb-8 p-6"
    >
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <h2 className="font-semibold text-foreground">Profile Completion</h2>
          <p className="mt-1 text-sm text-foreground/60">{getCompletionMessage()}</p>
        </div>
        <div className="text-right">
          <motion.p
            key={completion}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold gradient-text"
          >
            {completion}%
          </motion.p>
          <p className="text-xs text-foreground/60">Complete</p>
        </div>
      </div>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={`h-full bg-gradient-to-r ${getCompletionColor()}`}
          initial={{ width: 0 }}
          animate={{ width: `${completion}%` }}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </div>
    </motion.div>
  )
}
