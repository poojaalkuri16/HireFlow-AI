'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { ArrowLeft, MapPin, DollarSign, Briefcase, Clock, Share2 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

const jobDetails = {
  id: 1,
  title: 'Senior Frontend Engineer',
  company: 'TechCorp',
  location: 'San Francisco, CA',
  salary: '$150K - $200K',
  type: 'Full-time',
  remote: 'Remote',
  experience: 'Senior',
  postedAt: '2 days ago',
  description: 'We are looking for a talented frontend engineer to join our growing team.',
  fullDescription: `
We are seeking an experienced Senior Frontend Engineer to join TechCorp's product team. You will work on cutting-edge web applications used by millions of users worldwide.

Responsibilities:
- Design and develop responsive web applications using modern frameworks
- Collaborate with product managers and designers to implement new features
- Mentor junior developers and conduct code reviews
- Optimize application performance and ensure cross-browser compatibility
- Contribute to technical decisions and architecture improvements

Requirements:
- 5+ years of professional frontend development experience
- Strong proficiency in React, TypeScript, and modern CSS
- Experience with state management and API integration
- Excellent problem-solving and communication skills
- Experience with CI/CD pipelines and testing frameworks

Nice to Have:
- Experience with Next.js or similar frameworks
- Knowledge of performance optimization techniques
- Open source contributions
- Experience with accessibility standards (WCAG)
  `,
  benefits: [
    'Competitive salary and equity',
    'Comprehensive health insurance',
    '401(k) matching',
    '20 days paid time off',
    'Learning and development budget',
    'Home office setup',
    'Flexible work hours',
  ],
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { user } = useAuth()

  const handleApply = () => {
    if (!user) {
      router.push('/login')
      return
    }
    router.push(`/candidate/apply?jobId=${jobDetails.id}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Jobs
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-5xl font-bold text-foreground mb-2">{jobDetails.title}</h1>
                <p className="text-xl text-muted-foreground">{jobDetails.company}</p>
              </div>
              <div className="inline-flex px-4 py-2 rounded-lg border border-border bg-card">
                <span className="font-semibold text-primary">{jobDetails.type}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {jobDetails.location}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                {jobDetails.salary}
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                {jobDetails.remote}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Posted {jobDetails.postedAt}
              </div>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all"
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
                <h2 className="text-2xl font-bold text-foreground mb-4">About This Role</h2>
                <div className="prose prose-invert max-w-none">
                  {jobDetails.fullDescription.split('\n').map((line, idx) => (
                    line.trim() && (
                      <p key={idx} className="text-muted-foreground mb-4 leading-relaxed">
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
                <h3 className="font-semibold text-foreground mb-4">Interested?</h3>
                <button 
                  onClick={handleApply}
                  className="w-full rounded-lg bg-primary text-primary-foreground px-4 py-3 font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all mb-3"
                >
                  {user ? 'Apply Now' : 'Sign In to Apply'}
                </button>
                <button className="w-full rounded-lg border border-border text-foreground px-4 py-3 font-semibold hover:bg-muted transition-all flex items-center justify-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>

              {/* Benefits */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground mb-4">Benefits</h3>
                <ul className="space-y-3">
                  {jobDetails.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Job Info */}
              <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Experience Level</p>
                  <p className="font-semibold text-foreground">{jobDetails.experience}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Employment Type</p>
                  <p className="font-semibold text-foreground">{jobDetails.type}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Work Location</p>
                  <p className="font-semibold text-foreground">{jobDetails.location}</p>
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
