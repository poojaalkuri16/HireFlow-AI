'use client'

import { motion } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'

export default function ProfessionalInformation() {
  const { profileData, updateProfessionalInfo } = useProfile()

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
    >
      <h2 className="mb-6 text-xl font-bold text-foreground">
        Professional Information
      </h2>

      <div className="space-y-4">
        {[
          {
            label: 'Professional Headline',
            key: 'headline' as const,
            placeholder: 'Senior Frontend Engineer | React Expert',
          },
          {
            label: 'Professional Summary / Bio',
            key: 'summary' as const,
            placeholder: 'Passionate about building scalable web applications...',
            multiline: true,
          },
          {
            label: 'Years of Experience',
            key: 'yearsOfExperience' as const,
            placeholder: '5',
            type: 'number',
          },
        ].map((field, fieldIdx) => (
          <motion.div
            key={field.key}
            className="glass rounded-lg p-4"
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.35 + fieldIdx * 0.05 }}
          >
            <label className="text-xs font-medium text-foreground/60">
              {field.label}
            </label>
            {field.multiline ? (
              <textarea
                value={profileData.professionalInfo[field.key]}
                onChange={(e) =>
                  updateProfessionalInfo({ [field.key]: e.target.value })
                }
                placeholder={field.placeholder}
                rows={4}
                className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent resize-none"
              />
            ) : (
              <input
                type={field.type || 'text'}
                value={profileData.professionalInfo[field.key]}
                onChange={(e) =>
                  updateProfessionalInfo({ [field.key]: e.target.value })
                }
                placeholder={field.placeholder}
                className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
