'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { Search, MapPin, DollarSign, Briefcase, Clock } from 'lucide-react'

const mockInternships = [
  {
    id: 101,
    title: 'Software Engineering Intern',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$25/hr - $35/hr',
    duration: '12 weeks',
    remote: 'Remote',
    quarter: 'Summer 2024',
    major: 'Computer Science',
    postedAt: '1 day ago',
    description: 'Join our engineering team and work on real products used by millions.',
  },
  {
    id: 102,
    title: 'Product Management Intern',
    company: 'StartupXYZ',
    location: 'New York, NY',
    salary: '$20/hr - $28/hr',
    duration: '10 weeks',
    remote: 'Hybrid',
    quarter: 'Summer 2024',
    major: 'Any Major',
    postedAt: '3 days ago',
    description: 'Learn product management while working on features that matter.',
  },
  {
    id: 103,
    title: 'Data Science Intern',
    company: 'AI Solutions',
    location: 'Boston, MA',
    salary: '$24/hr - $32/hr',
    duration: '12 weeks',
    remote: 'On-site',
    quarter: 'Summer 2024',
    major: 'Statistics, Math',
    postedAt: '2 days ago',
    description: 'Build machine learning models and analyze large datasets.',
  },
  {
    id: 104,
    title: 'UX Design Intern',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    salary: '$18/hr - $26/hr',
    duration: '10 weeks',
    remote: 'Hybrid',
    quarter: 'Summer 2024',
    major: 'Design, Any Major',
    postedAt: '5 days ago',
    description: 'Create beautiful user experiences and learn design thinking.',
  },
  {
    id: 105,
    title: 'Marketing Intern',
    company: 'GrowthCo',
    location: 'Austin, TX',
    salary: '$16/hr - $22/hr',
    duration: '12 weeks',
    remote: 'Remote',
    quarter: 'Fall 2024',
    major: 'Business, Marketing',
    postedAt: '4 days ago',
    description: 'Help drive growth and build brand awareness campaigns.',
  },
  {
    id: 106,
    title: 'DevOps Intern',
    company: 'CloudTech',
    location: 'Seattle, WA',
    salary: '$22/hr - $30/hr',
    duration: '12 weeks',
    remote: 'Remote',
    quarter: 'Summer 2024',
    major: 'Computer Science',
    postedAt: '1 week ago',
    description: 'Learn cloud infrastructure and automation practices.',
  },
]

export default function InternshipsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    quarter: 'all',
    location: 'all',
    remote: 'all',
  })

  const filteredInternships = mockInternships.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesQuarter = filters.quarter === 'all' || internship.quarter === filters.quarter
    const matchesLocation = filters.location === 'all' || internship.location.includes(filters.location)
    const matchesRemote = filters.remote === 'all' || internship.remote === filters.remote

    return matchesSearch && matchesQuarter && matchesLocation && matchesRemote
  })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 border-b border-border bg-gradient-to-b from-secondary/5 to-transparent">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-balance">
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                Internship Programs
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Launch your career with paid internships at leading companies.
            </p>
          </motion.div>

          {/* Search */}
          <div className="relative mb-8 max-w-2xl mx-auto">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search internships..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-semibold text-foreground mb-3">Season</h3>
                <select
                  value={filters.quarter}
                  onChange={(e) => setFilters({ ...filters, quarter: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="all">All Seasons</option>
                  <option value="Summer 2024">Summer 2024</option>
                  <option value="Fall 2024">Fall 2024</option>
                  <option value="Winter 2024">Winter 2024</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Location</h3>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="all">All Locations</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="New York">New York</option>
                  <option value="Boston">Boston</option>
                  <option value="Seattle">Seattle</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Work Arrangement</h3>
                <select
                  value={filters.remote}
                  onChange={(e) => setFilters({ ...filters, remote: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="all">All Options</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>
            </motion.div>

            {/* Results */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredInternships.length} of {mockInternships.length} internships
                </p>

                {filteredInternships.length > 0 ? (
                  filteredInternships.map((internship, index) => (
                    <motion.div
                      key={internship.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="rounded-lg border border-border bg-card p-6 hover:border-secondary/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <Link href={`/internships/${internship.id}`} className="block">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-foreground hover:text-secondary transition-colors">
                              {internship.title}
                            </h3>
                            <p className="text-muted-foreground">{internship.company}</p>
                          </div>
                          <div className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-secondary/10 text-secondary">
                            {internship.quarter}
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{internship.description}</p>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {internship.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {internship.salary}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {internship.duration}
                          </div>
                          <div className="ml-auto text-xs text-muted-foreground">
                            {internship.postedAt}
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No internships found matching your criteria.</p>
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
