'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'
import { Trash2, Plus } from 'lucide-react'

export default function EducationSection() {
  const { profileData, addEducation, updateEducation, removeEducation } =
    useProfile()

  const handleAddEducation = () => {
    addEducation({
      degree: '',
      institution: '',
      university: '',
      branch: '',
      cgpa: '',
      startYear: '',
      endYear: '',
    })
  }

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Education</h2>
        <motion.button
          onClick={handleAddEducation}
          className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition-smooth hover:bg-accent/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="h-4 w-4" />
          Add Education
        </motion.button>
      </div>

      <AnimatePresence mode="popLayout">
        {profileData.education.map((edu, idx) => (
          <motion.div
            key={edu.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-4 glass rounded-lg p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground/60">
                Education #{idx + 1}
              </span>
              {profileData.education.length > 1 && (
                <motion.button
                  onClick={() => removeEducation(edu.id)}
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 transition-smooth hover:bg-red-500/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </motion.button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Degree *
                </label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  placeholder="Bachelor of Technology"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.05 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Institution *
                </label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) =>
                    updateEducation(edu.id, { institution: e.target.value })
                  }
                  placeholder="Indian Institute of Technology"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.1 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  University
                </label>
                <input
                  type="text"
                  value={edu.university}
                  onChange={(e) =>
                    updateEducation(edu.id, { university: e.target.value })
                  }
                  placeholder="Delhi University"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.15 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Branch / Specialization
                </label>
                <input
                  type="text"
                  value={edu.branch}
                  onChange={(e) => updateEducation(edu.id, { branch: e.target.value })}
                  placeholder="Computer Science"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.2 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  CGPA
                </label>
                <input
                  type="text"
                  value={edu.cgpa}
                  onChange={(e) => updateEducation(edu.id, { cgpa: e.target.value })}
                  placeholder="8.5"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.25 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Start Year *
                </label>
                <input
                  type="number"
                  value={edu.startYear}
                  onChange={(e) =>
                    updateEducation(edu.id, { startYear: e.target.value })
                  }
                  placeholder="2019"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.3 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  End Year *
                </label>
                <input
                  type="number"
                  value={edu.endYear}
                  onChange={(e) => updateEducation(edu.id, { endYear: e.target.value })}
                  placeholder="2023"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
