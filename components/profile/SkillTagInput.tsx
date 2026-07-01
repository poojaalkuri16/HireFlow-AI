'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'
import { X } from 'lucide-react'

export default function SkillTagInput() {
  const { profileData, addSkill, removeSkill } = useProfile()
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (inputValue.trim()) {
        addSkill(inputValue.trim())
        setInputValue('')
      }
    } else if (e.key === 'Backspace' && inputValue === '' && profileData.skills.length > 0) {
      removeSkill(profileData.skills[profileData.skills.length - 1])
    }
  }

  const handleRemoveSkill = (skill: string) => {
    removeSkill(skill)
  }

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h2 className="mb-6 text-xl font-bold text-foreground">Skills</h2>

      <div className="glass rounded-lg p-4">
        <div className="flex flex-wrap gap-2">
          <AnimatePresence mode="popLayout">
            {profileData.skills.map((skill, idx) => (
              <motion.div
                key={`${skill}-${idx}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="group relative flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2"
              >
                <span className="text-sm font-medium text-accent">{skill}</span>
                <motion.button
                  onClick={() => handleRemoveSkill(skill)}
                  className="flex items-center justify-center rounded-full p-1 text-accent/60 hover:bg-accent/30 hover:text-accent transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="h-3 w-3" />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>

          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              profileData.skills.length === 0
                ? 'Type a skill and press Enter...'
                : 'Add another skill...'
            }
            className="min-w-[200px] flex-1 bg-transparent text-foreground outline-none placeholder:text-foreground/40 focus:text-accent"
          />
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-foreground/60">
          <span>Press</span>
          <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono">Enter</kbd>
          <span>to add skill</span>
          <span className="mx-1">•</span>
          <span>Press</span>
          <kbd className="rounded bg-white/10 px-2 py-0.5 font-mono">Backspace</kbd>
          <span>on empty input to remove last skill</span>
        </div>
      </div>

      {profileData.skills.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-center text-foreground/60"
        >
          <p className="text-sm">No skills added yet</p>
          <p className="text-xs mt-1">Start typing to add your skills</p>
        </motion.div>
      )}
    </motion.div>
  )
}
