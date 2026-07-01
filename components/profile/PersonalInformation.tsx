'use client'

import { motion } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'

export default function PersonalInformation() {
  const { profileData, updatePersonalInfo } = useProfile()

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="mb-6 text-xl font-bold text-foreground">
        Personal Information
      </h2>

      <div className="space-y-4">
        {[
          { label: 'Full Name', key: 'fullName' as const, placeholder: 'John Doe' },
          { label: 'Email', key: 'email' as const, placeholder: 'john@example.com', type: 'email' },
          { label: 'Phone Number', key: 'phone' as const, placeholder: '+1 (555) 123-4567' },
          { label: 'Location', key: 'location' as const, placeholder: 'San Francisco, CA' },
        ].map((field, fieldIdx) => (
          <motion.div
            key={field.key}
            className="glass rounded-lg p-4"
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + fieldIdx * 0.05 }}
          >
            <label className="text-xs font-medium text-foreground/60">
              {field.label}
            </label>
            <input
              type={field.type || 'text'}
              value={profileData.personalInfo[field.key]}
              onChange={(e) => updatePersonalInfo({ [field.key]: e.target.value })}
              placeholder={field.placeholder}
              className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
