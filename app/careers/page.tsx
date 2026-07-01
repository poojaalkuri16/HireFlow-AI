'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { Search, MapPin, DollarSign, Briefcase, ChevronDown } from 'lucide-react'

const mockJobs = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$150K - $200K',
    type: 'Full-time',
    remote: 'Remote',
    experience: 'Senior',
    category: 'Engineering',
    postedAt: '2 days ago',
    description: 'We are looking for a talented frontend engineer to join our growing team.',
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'StartupXYZ',
    location: 'New York, NY',
    salary: '$130K - $170K',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: 'Mid-level',
    category: 'Product',
    postedAt: '1 day ago',
    description: 'Lead product strategy and drive user-centric innovation.',
  },
  {
    id: 3,
    title: 'Data Scientist',
    company: 'AI Solutions',
    location: 'Boston, MA',
    salary: '$140K - $190K',
    type: 'Full-time',
    remote: 'On-site',
    experience: 'Mid-level',
    category: 'Data',
    postedAt: '3 days ago',
    description: 'Build machine learning models that impact millions of users.',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    salary: '$120K - $160K',
    type: 'Full-time',
    remote: 'Remote',
    experience: 'Mid-level',
    category: 'Engineering',
    postedAt: '1 week ago',
    description: 'Optimize infrastructure and ensure system reliability.',
  },
  {
    id: 5,
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    salary: '$100K - $140K',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: 'Mid-level',
    category: 'Design',
    postedAt: '5 days ago',
    description: 'Create beautiful and intuitive user experiences.',
  },
  {
    id: 6,
    title: 'Marketing Manager',
    company: 'GrowthCo',
    location: 'Austin, TX',
    salary: '$90K - $130K',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: 'Mid-level',
    category: 'Marketing',
    postedAt: '4 days ago',
    description: 'Drive growth and build brand awareness.',
  },
  {
    id: 7,
    title: 'Software Engineering Intern',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$20 - $25/hour',
    type: 'Internship',
    remote: 'Remote',
    experience: 'Entry-level',
    category: 'Engineering',
    postedAt: '1 day ago',
    description: 'Join our engineering team for a 3-month internship. Perfect for students learning real-world development.',
  },
]

export default function CareersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    location: 'all',
    type: 'all',
    remote: 'all',
    experience: 'all',
  })

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesLocation = filters.location === 'all' || job.location.includes(filters.location)
    const matchesType = filters.type === 'all' || job.type === filters.type
    const matchesRemote = filters.remote === 'all' || job.remote === filters.remote
    const matchesExperience = filters.experience === 'all' || job.experience === filters.experience

    return matchesSearch && matchesLocation && matchesType && matchesRemote && matchesExperience
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-balance">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Join Our Team
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover exciting career opportunities and make an impact.
            </p>
          </motion.div>

          {/* Search */}
          <div className="relative mb-8 max-w-2xl mx-auto">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search jobs by title, company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-semibold text-foreground mb-3">Location</h3>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="all">All Locations</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="New York">New York</option>
                  <option value="Boston">Boston</option>
                  <option value="Seattle">Seattle</option>
                  <option value="Los Angeles">Los Angeles</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Employment Type</h3>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="all">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Remote Status</h3>
                <select
                  value={filters.remote}
                  onChange={(e) => setFilters({ ...filters, remote: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="all">All Options</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Experience Level</h3>
                <select
                  value={filters.experience}
                  onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="all">All Levels</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid-level">Mid-level</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>
            </motion.div>

            {/* Jobs List */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredJobs.length} of {mockJobs.length} positions
                </p>

                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job, index) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="rounded-lg border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <Link href={`/careers/${job.id}`} className="block">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                              {job.title}
                            </h3>
                            <p className="text-muted-foreground">{job.company}</p>
                          </div>
                          <div className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                            {job.type}
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {job.salary}
                          </div>
                          <div className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {job.remote}
                          </div>
                          <div className="ml-auto text-xs text-muted-foreground">
                            {job.postedAt}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No jobs found matching your criteria.</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
