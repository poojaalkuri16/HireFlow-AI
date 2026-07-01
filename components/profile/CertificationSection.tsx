'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'
import { Trash2, Plus, ExternalLink } from 'lucide-react'

export default function CertificationSection() {
  const { profileData, addCertification, updateCertification, removeCertification } =
    useProfile()

  const handleAddCertification = () => {
    addCertification({
      name: '',
      issuingOrganization: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      credentialUrl: '',
    })
  }

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Certifications</h2>
        <motion.button
          onClick={handleAddCertification}
          className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition-smooth hover:bg-accent/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="h-4 w-4" />
          Add Certification
        </motion.button>
      </div>

      <AnimatePresence mode="popLayout">
        {profileData.certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-4 glass rounded-lg p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground/60">
                Certification #{idx + 1}
              </span>
              <motion.button
                onClick={() => removeCertification(cert.id)}
                className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 transition-smooth hover:bg-red-500/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Certification Name
                </label>
                <input
                  type="text"
                  value={cert.name}
                  onChange={(e) =>
                    updateCertification(cert.id, { name: e.target.value })
                  }
                  placeholder="AWS Certified Solutions Architect"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.05 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Issuing Organization
                </label>
                <input
                  type="text"
                  value={cert.issuingOrganization}
                  onChange={(e) =>
                    updateCertification(cert.id, {
                      issuingOrganization: e.target.value,
                    })
                  }
                  placeholder="Amazon Web Services"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.1 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Issue Date
                </label>
                <input
                  type="date"
                  value={cert.issueDate}
                  onChange={(e) =>
                    updateCertification(cert.id, { issueDate: e.target.value })
                  }
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.15 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Expiry Date (Optional)
                </label>
                <input
                  type="date"
                  value={cert.expiryDate}
                  onChange={(e) =>
                    updateCertification(cert.id, { expiryDate: e.target.value })
                  }
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.2 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Credential ID (Optional)
                </label>
                <input
                  type="text"
                  value={cert.credentialId}
                  onChange={(e) =>
                    updateCertification(cert.id, { credentialId: e.target.value })
                  }
                  placeholder="AWS-ASA-12345"
                  className="mt-2 w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.05 + 0.25 }}
              >
                <label className="text-xs font-medium text-foreground/60">
                  Credential URL (Optional)
                </label>
                <div className="relative mt-2">
                  <input
                    type="url"
                    value={cert.credentialUrl}
                    onChange={(e) =>
                      updateCertification(cert.id, { credentialUrl: e.target.value })
                    }
                    placeholder="https://aws.amazon.com/verify"
                    className="w-full bg-transparent text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:text-accent pr-8"
                  />
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-accent hover:text-accent/80"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {profileData.certifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 text-foreground/60"
        >
          <p className="text-sm">No certifications added yet</p>
          <p className="text-xs mt-1">Click "Add Certification" to get started</p>
        </motion.div>
      )}
    </motion.div>
  )
}
