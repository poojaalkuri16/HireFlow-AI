'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Briefcase, DollarSign } from 'lucide-react'
import { ProfileProvider, useProfile } from '@/lib/profile-context'
import ApplicationConfirmationModal from '@/components/application/ApplicationConfirmationModal'

const mockJobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$150K - $180K',
    type: 'Full-time',
    match: 98,
    description: 'We are looking for an experienced frontend engineer to join our team. You will be responsible for building and maintaining user interfaces for our web applications. The ideal candidate has strong experience with React, TypeScript, and modern CSS frameworks. You will work closely with our design and backend teams to create seamless user experiences. This role offers competitive compensation, flexible working hours, and opportunities for professional growth.',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'StartupHub',
    location: 'Remote',
    salary: '$120K - $150K',
    type: 'Full-time',
    match: 92,
    description: 'Join our fast-growing startup as a full stack developer. You will work on building scalable web applications using Node.js, React, and PostgreSQL. We are looking for someone who is passionate about clean code and best practices. You will have the opportunity to work on all aspects of our product, from database design to frontend implementation. Our team is distributed and we value autonomy and continuous learning.',
  },
  {
    id: 3,
    title: 'React Developer',
    company: 'Global Solutions',
    location: 'New York, NY',
    salary: '$130K - $160K',
    type: 'Full-time',
    match: 87,
    description: 'We need a React expert to lead our frontend team. You will be responsible for architecting and implementing complex user interfaces. The role involves mentoring junior developers, conducting code reviews, and establishing best practices for our frontend codebase. Experience with state management libraries like Redux or Zustand is required. Knowledge of testing frameworks and CI/CD pipelines is a plus.',
  },
  {
    id: 4,
    title: 'Lead Frontend Engineer',
    company: 'InnovateLabs',
    location: 'Austin, TX',
    salary: '$170K - $200K',
    type: 'Full-time',
    match: 95,
    description: 'Help us build the next generation of web applications. As a Lead Frontend Engineer, you will drive technical decisions and lead a team of talented developers. We are looking for someone with deep expertise in modern JavaScript frameworks and performance optimization. You will work closely with product management to translate requirements into technical solutions. This is a high-impact role with significant ownership and growth opportunities.',
  },
]

function JobsContent() {
  const router = useRouter()
  const { calculateCompletion } = useProfile()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedJob, setSelectedJob] = useState<typeof mockJobs[0] | null>(null)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [showFullDescription, setShowFullDescription] = useState(false)

  const filteredJobs = mockJobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleJobSelect = (job: typeof mockJobs[0]) => {
    setSelectedJob(job)
    setShowFullDescription(false)
  }

  const handleApply = () => {
    if (!selectedJob) return
    setShowApplyModal(true)
  }

  const handleConfirmApplication = () => {
    // TODO: Replace with Supabase integration
    console.log('Submitting application for:', selectedJob?.title)

    // Create mock application
    const mockApplication = {
      id: Date.now().toString(),
      jobTitle: selectedJob?.title,
      company: selectedJob?.company,
      location: selectedJob?.location,
      employmentType: selectedJob?.type,
      appliedDate: new Date().toISOString(),
      currentStatus: 'Applied' as const,
      rejected: false,
    }

    // Store in localStorage for demo
    const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]')
    localStorage.setItem('applications', JSON.stringify([...existingApplications, mockApplication]))

    // Redirect to applications page
    router.push('/candidate/applications')
  }

  const DESCRIPTION_MAX_LENGTH = 200
  const shouldTruncate = (selectedJob?.description?.length || 0) > DESCRIPTION_MAX_LENGTH
  const displayDescription = showFullDescription
    ? selectedJob?.description
    : selectedJob?.description?.slice(0, DESCRIPTION_MAX_LENGTH) + (shouldTruncate ? '...' : '')

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground">
            Find Your Next <span className="gradient-text">Opportunity</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Powered by AI-driven recommendations
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Search jobs by title or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 pl-12 pr-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
            />
          </div>
        </motion.div>

        {/* Jobs Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Job List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-4">
              {filteredJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  onClick={() => handleJobSelect(job)}
                  className={`group cursor-pointer rounded-lg p-4 transition-all ${
                    selectedJob?.id === job.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`font-semibold truncate flex-1 ${
                        selectedJob?.id === job.id ? 'text-white' : 'text-foreground group-hover:text-accent'
                      } transition-colors`}>
                        {job.title}
                      </h3>
                      <div className={`flex-shrink-0 rounded-lg px-2 py-1 text-xs font-bold whitespace-nowrap ${
                        selectedJob?.id === job.id
                          ? 'bg-white/20 text-white'
                          : 'bg-accent/20 text-accent'
                      }`}>
                        {job.match}%
                      </div>
                    </div>
                    <p className={`text-sm truncate ${
                      selectedJob?.id === job.id ? 'text-white/80' : 'text-foreground/60'
                    }`}>
                      {job.company}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Job Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            {selectedJob ? (
              <motion.div
                key={selectedJob.id}
                className="card-premium p-8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-3xl font-bold text-foreground">
                        {selectedJob.title}
                      </h2>
                      <p className="mt-2 text-lg text-foreground/70">
                        {selectedJob.company}
                      </p>
                    </div>
                    <div className="rounded-lg bg-accent/20 px-4 py-2 text-center">
                      <p className="text-xs text-foreground/60">AI Match</p>
                      <p className="text-2xl font-bold gradient-text">
                        {selectedJob.match}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Job details */}
                <div className="mb-6 grid grid-cols-2 gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-foreground/60">Location</p>
                      <p className="font-medium text-foreground">
                        {selectedJob.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-foreground/60">Salary</p>
                      <p className="font-medium text-foreground">
                        {selectedJob.salary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-xs text-foreground/60">Type</p>
                      <p className="font-medium text-foreground">
                        {selectedJob.type}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="mb-3 font-semibold text-foreground">
                    About this role
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {displayDescription}
                  </p>
                  {shouldTruncate && (
                    <motion.button
                      onClick={() => setShowFullDescription(!showFullDescription)}
                      className="mt-3 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {showFullDescription ? 'Show Less' : 'Show More'}
                    </motion.button>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-4">
                  <motion.button
                    onClick={handleApply}
                    className="flex-1 rounded-lg bg-gradient-to-r from-accent to-secondary py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Apply Now
                  </motion.button>
                  <motion.button
                    className="rounded-lg border border-accent/30 px-6 py-3 font-semibold text-foreground transition-smooth hover:bg-accent/10"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Save
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="card-premium flex h-96 items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-center text-foreground/60">
                  Select a job to view details
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Application Confirmation Modal */}
        {selectedJob && (
          <ApplicationConfirmationModal
            isOpen={showApplyModal}
            onClose={() => setShowApplyModal(false)}
            onConfirm={handleConfirmApplication}
            job={{
              title: selectedJob.title,
              company: selectedJob.company,
              location: selectedJob.location,
              type: selectedJob.type,
            }}
          />
        )}
      </div>
    </div>
  )
}

export default function CandidateJobsPage() {
  return (
    <ProfileProvider>
      <JobsContent />
    </ProfileProvider>
  )
}
