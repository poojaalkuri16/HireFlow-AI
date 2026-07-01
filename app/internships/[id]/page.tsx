'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { ArrowLeft, MapPin, DollarSign, Clock, Share2 } from 'lucide-react'

const internshipDetails = {
  id: 101,
  title: 'Software Engineering Intern',
  company: 'TechCorp',
  location: 'San Francisco, CA',
  salary: '$25/hr - $35/hr',
  duration: '12 weeks',
  remote: 'Remote',
  quarter: 'Summer 2024',
  postedAt: '1 day ago',
  description: 'Join our engineering team and work on real products used by millions.',
  fullDescription: `
Join TechCorp's engineering internship program and gain hands-on experience building production software. You'll work alongside experienced engineers, contribute to real projects, and develop skills that will accelerate your career.

What You'll Do:
- Develop features for our web and mobile applications
- Participate in code reviews and learn best practices
- Collaborate with cross-functional teams
- Attend weekly tech talks and workshops
- Build projects that impact real users

What We're Looking For:
- Currently pursuing a degree in Computer Science or related field
- Strong foundation in programming (Python, Java, JavaScript, or C++)
- Problem-solving mindset and curiosity
- Ability to work effectively in a team
- Strong communication skills
  `,
  perks: [
    'Competitive hourly rate ($25-$35/hr)',
    'Full-time schedule (40 hours/week)',
    'Free lunch and snacks',
    'Professional development budget',
    'Networking with industry professionals',
    'Potential for full-time conversion',
    'Flexible hours and remote work',
  ],
}

export default function InternshipDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="border-b border-border bg-gradient-to-b from-secondary/5 to-transparent">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/internships"
              className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Internships
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-5xl font-bold text-foreground mb-2">{internshipDetails.title}</h1>
                <p className="text-xl text-muted-foreground">{internshipDetails.company}</p>
              </div>
              <div className="inline-flex px-4 py-2 rounded-lg border border-border bg-card">
                <span className="font-semibold text-secondary">{internshipDetails.quarter}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {internshipDetails.location}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                {internshipDetails.salary}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {internshipDetails.duration}
              </div>
              <div className="ml-auto text-xs">
                Posted {internshipDetails.postedAt}
              </div>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary text-white px-6 py-3 font-semibold hover:shadow-lg hover:shadow-secondary/20 transition-all"
            >
              Apply Now
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">About This Internship</h2>
                <div className="space-y-4">
                  {internshipDetails.fullDescription.split('\n').map((line, idx) => (
                    line.trim() && (
                      <p key={idx} className="text-muted-foreground leading-relaxed">
                        {line}
                      </p>
                    )
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Apply Card */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground mb-4">Ready to Apply?</h3>
                <button className="w-full rounded-lg bg-secondary text-white px-4 py-3 font-semibold hover:shadow-lg hover:shadow-secondary/20 transition-all mb-3">
                  Apply Now
                </button>
                <button className="w-full rounded-lg border border-border text-foreground px-4 py-3 font-semibold hover:bg-muted transition-all flex items-center justify-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>

              {/* Perks */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground mb-4">Perks & Benefits</h3>
                <ul className="space-y-3">
                  {internshipDetails.perks.map((perk, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="text-secondary mt-1">✓</span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Details */}
              <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="font-semibold text-foreground">{internshipDetails.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Compensation</p>
                  <p className="font-semibold text-foreground">{internshipDetails.salary}/hour</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Work Arrangement</p>
                  <p className="font-semibold text-foreground">{internshipDetails.remote}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
