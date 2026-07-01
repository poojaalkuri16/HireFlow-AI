'use client'

import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth-context'
import { ProfileProvider, useProfile } from '@/lib/profile-context'
import PersonalInformation from '@/components/profile/PersonalInformation'
import ProfessionalInformation from '@/components/profile/ProfessionalInformation'
import EducationSection from '@/components/profile/EducationSection'
import CertificationSection from '@/components/profile/CertificationSection'
import SkillTagInput from '@/components/profile/SkillTagInput'
import ResumeUploader from '@/components/profile/ResumeUploader'
import ProfileCompletion from '@/components/profile/ProfileCompletion'

function ProfileContent() {
  const { user } = useAuth()
  const { saveProfile } = useProfile()

  const handleSave = async () => {
    if (!user) {
      alert('Please log in first.')
      return
    }

    await saveProfile()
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
            Your <span className="gradient-text">Profile</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Manage your professional information
          </p>
        </motion.div>

        {/* Profile Completion */}
        <ProfileCompletion />

        {/* Profile Sections */}
        <div className="space-y-6">
          <PersonalInformation />
          <ProfessionalInformation />
          <EducationSection />
          <CertificationSection />
          <SkillTagInput />
          <ResumeUploader />
        </div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <motion.button
            onClick={handleSave}
            className="w-full rounded-lg bg-gradient-to-r from-accent to-secondary py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Save Profile
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <ProfileProvider>
      <ProfileContent />
    </ProfileProvider>
  )
}