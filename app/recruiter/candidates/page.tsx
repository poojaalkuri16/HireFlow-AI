'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Search, Star, FileText, Briefcase } from 'lucide-react'

const mockCandidates = [
  {
    id: 1,
    name: 'Alex Johnson',
    title: 'Senior Frontend Engineer',
    match: 98,
    experience: '8 years',
    skills: ['React', 'TypeScript', 'Node.js'],
    resume: true,
    status: 'interviewed',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    title: 'Full Stack Developer',
    match: 92,
    experience: '6 years',
    skills: ['JavaScript', 'Python', 'AWS'],
    resume: true,
    status: 'pending',
  },
  {
    id: 3,
    name: 'Mike Davis',
    title: 'React Specialist',
    match: 87,
    experience: '5 years',
    skills: ['React', 'CSS', 'GraphQL'],
    resume: true,
    status: 'screening',
  },
  {
    id: 4,
    name: 'Emma Wilson',
    title: 'Backend Engineer',
    match: 85,
    experience: '7 years',
    skills: ['Java', 'Kotlin', 'PostgreSQL'],
    resume: true,
    status: 'pending',
  },
]

export default function RecruiterCandidatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCandidate, setSelectedCandidate] = useState<typeof mockCandidates[0] | null>(mockCandidates[0])

  const filteredCandidates = mockCandidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground">
            Manage <span className="gradient-text">Candidates</span>
          </h1>
          <p className="mt-2 text-foreground/60">
            Review and manage candidate profiles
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
              placeholder="Search candidates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 pl-12 pr-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
            />
          </div>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Candidates list */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <div className="space-y-3 max-h-[700px] overflow-y-auto">
              {filteredCandidates.map((candidate, i) => (
                <motion.div
                  key={candidate.id}
                  onClick={() => setSelectedCandidate(candidate)}
                  className={`glass group cursor-pointer p-4 rounded-lg transition-smooth ${
                    selectedCandidate?.id === candidate.id
                      ? 'ring-2 ring-accent bg-white/10'
                      : 'hover:bg-white/8'
                  }`}
                  whileHover={{ translateX: 4 }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                        {candidate.name}
                      </h3>
                      <p className="text-xs text-foreground/60">{candidate.title}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(Math.round(candidate.match / 20))].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Candidate details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            {selectedCandidate ? (
              <motion.div
                key={selectedCandidate.id}
                className="card-premium p-8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {/* Header */}
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">
                      {selectedCandidate.name}
                    </h2>
                    <p className="mt-1 text-lg text-foreground/70">
                      {selectedCandidate.title}
                    </p>
                  </div>
                  <div className="rounded-lg bg-accent/20 px-4 py-2 text-center">
                    <p className="text-xs text-foreground/60">AI Match</p>
                    <p className="text-2xl font-bold gradient-text">
                      {selectedCandidate.match}%
                    </p>
                  </div>
                </div>

                {/* Experience */}
                <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
                  <Briefcase className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/60">Experience</p>
                    <p className="font-medium text-foreground">
                      {selectedCandidate.experience}
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h3 className="mb-3 font-semibold text-foreground">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="mb-6">
                  <p className="text-xs text-foreground/60">Current Status</p>
                  <p className="mt-1 capitalize font-medium text-foreground">
                    {selectedCandidate.status.replace('_', ' ')}
                  </p>
                </div>

                {/* AI Analysis */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6 rounded-lg bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/20 p-4"
                >
                  <h3 className="mb-2 font-semibold text-foreground">AI Analysis</h3>
                  <p className="text-sm text-foreground/70">
                    Excellent match for frontend roles. Strong React expertise with 8 years of experience. Recommended for senior positions.
                  </p>
                </motion.div>

                {/* Actions */}
                <div className="flex gap-4">
                  <motion.button
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-secondary py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FileText className="h-5 w-5" />
                    View Resume
                  </motion.button>
                  <motion.button
                    className="flex-1 rounded-lg border border-accent/30 px-4 py-3 font-semibold text-foreground transition-smooth hover:bg-accent/10"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Schedule Interview
                  </motion.button>
                </div>
              </motion.div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
