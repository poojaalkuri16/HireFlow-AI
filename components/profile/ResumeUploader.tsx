'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useProfile } from '@/lib/profile-context'
import { Upload, FileText, Trash2, CheckCircle, AlertCircle } from 'lucide-react'

const MAX_FILE_SIZE = 1 * 1024 * 1024 // 1 MB
const ACCEPTED_TYPES = ['application/pdf']

export default function ResumeUploader() {
  const { profileData, setResume } = useProfile()
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Only PDF files are accepted'
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 1 MB'
    }
    return null
  }

  const handleFile = (file: File) => {
    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    setError(null)
    setResume({
      file,
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
    })
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleRemove = () => {
    setResume(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  const formatDate = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <motion.div
      className="card-premium p-6"
      whileHover={{ boxShadow: '0 20px 40px rgba(139, 92, 246, 0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
    >
      <h2 className="mb-6 text-xl font-bold text-foreground">Resume</h2>

      <AnimatePresence mode="wait">
        {profileData.resume ? (
          <motion.div
            key="uploaded"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-lg p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                <FileText className="h-6 w-6 text-accent" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">
                    {profileData.resume.fileName}
                  </h3>
                  <CheckCircle className="h-4 w-4 text-green-400" />
                </div>

                <div className="mt-2 flex flex-wrap gap-4 text-sm text-foreground/60">
                  <span>{formatFileSize(profileData.resume.fileSize)}</span>
                  <span>•</span>
                  <span>Uploaded {formatDate(profileData.resume.uploadedAt)}</span>
                </div>

                <div className="mt-3 flex gap-3">
                  <motion.button
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg bg-accent/20 px-4 py-2 text-sm font-semibold text-accent transition-smooth hover:bg-accent/30"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Replace Resume
                  </motion.button>
                  <motion.button
                    onClick={handleRemove}
                    className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition-smooth hover:bg-red-500/20"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`glass rounded-lg p-8 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-2 border-accent bg-accent/10'
                  : 'border-2 border-dashed border-white/20 hover:border-accent/50 hover:bg-white/5'
              }`}
            >
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: isDragging ? 1.1 : 1 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-4"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${
                    isDragging ? 'bg-accent/30' : 'bg-accent/20'
                  }`}
                >
                  <Upload className="h-8 w-8 text-accent" />
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    {isDragging ? 'Drop your resume here' : 'Upload your resume'}
                  </p>
                  <p className="mt-1 text-sm text-foreground/60">
                    Drag and drop or click to browse
                  </p>
                </div>

                <div className="text-xs text-foreground/40">
                  <p>PDF only • Max 1 MB</p>
                </div>
              </motion.div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
              >
                <AlertCircle className="h-4 w-4" />
                {error}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileSelect}
        className="hidden"
      />
    </motion.div>
  )
}
