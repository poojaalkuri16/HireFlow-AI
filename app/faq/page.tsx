'use client'

import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      category: 'Getting Started',
      items: [
        {
          q: 'How do I sign up as a candidate?',
          a: 'Click the "Get Started" button and select "Candidate" as your role. Fill in your details, upload your resume, and you can start applying to jobs immediately.',
        },
        {
          q: 'How do I sign up as a recruiter?',
          a: 'Click "Get Started" and select "Recruiter". Verify your company email, and you\'ll get access to the recruiter dashboard to post jobs and manage candidates.',
        },
        {
          q: 'What information do I need to create an account?',
          a: 'For candidates: name, email, password, and resume. For recruiters: company name, email, phone, and company details.',
        },
      ],
    },
    {
      category: 'For Candidates',
      items: [
        {
          q: 'How do I apply for a job?',
          a: 'Sign in to your candidate account, browse or search for jobs, click "Apply", and complete the application form. You can track your application status in the dashboard.',
        },
        {
          q: 'Can I save jobs for later?',
          a: 'Yes! Click the heart icon on any job to save it. You can view all saved jobs in your "Saved Jobs" section.',
        },
        {
          q: 'How can I track my applications?',
          a: 'Go to "My Applications" in your dashboard to see all submitted applications, their status, and recruiter feedback.',
        },
        {
          q: 'Can I update my profile after signing up?',
          a: 'Yes, you can update your profile anytime. Go to Settings and edit your personal information, skills, experience, or resume.',
        },
      ],
    },
    {
      category: 'For Recruiters',
      items: [
        {
          q: 'How do I post a job?',
          a: 'In your recruiter dashboard, click "Post a Job", fill in job details, requirements, and salary information, then publish it. The job will appear in our careers section immediately.',
        },
        {
          q: 'How does the AI matching work?',
          a: 'Our AI analyzes candidate profiles against your job requirements to find the best matches. Higher match percentages indicate candidates better aligned with the position.',
        },
        {
          q: 'Can I manage multiple recruiters on my account?',
          a: 'Yes! On the Professional and Enterprise plans, you can add team members with different permission levels.',
        },
        {
          q: 'What are your hiring analytics?',
          a: 'View comprehensive metrics including application rates, time-to-hire, source effectiveness, and hiring funnel visualization.',
        },
      ],
    },
    {
      category: 'Billing & Plans',
      items: [
        {
          q: 'Is there a free trial?',
          a: 'Yes, all plans include a 14-day free trial with full access. No credit card required to start.',
        },
        {
          q: 'Can I cancel anytime?',
          a: 'Absolutely. You can cancel your subscription anytime with no penalties or long-term contracts.',
        },
        {
          q: 'Do you offer refunds?',
          a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, we\'ll refund your subscription fee.',
        },
      ],
    },
    {
      category: 'Security & Privacy',
      items: [
        {
          q: 'Is my data secure?',
          a: 'Yes. We use industry-standard encryption and comply with GDPR, SOC 2, and ISO 27001 standards.',
        },
        {
          q: 'How is my resume stored?',
          a: 'Your resume is securely stored and only shared with recruiters for positions you apply to.',
        },
        {
          q: 'Can I delete my account?',
          a: 'Yes. You can delete your account in Settings. All your data will be permanently removed within 30 days.',
        },
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        {/* Header */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold tracking-tight lg:text-6xl text-balance mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Questions</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about HireFlow AI. Can&apos;t find what you&apos;re looking for? Contact our support team.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-12">
            {faqs.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h2 className="text-2xl font-bold mb-6">{section.category}</h2>
                <div className="space-y-4">
                  {section.items.map((item, itemIndex) => {
                    const globalIndex = sectionIndex * 100 + itemIndex
                    return (
                      <div
                        key={itemIndex}
                        className="border border-border rounded-lg overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                          className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors"
                        >
                          <h3 className="text-lg font-medium text-left">{item.q}</h3>
                          <ChevronDown
                            className={`h-5 w-5 text-muted-foreground transition-transform ${
                              openIndex === globalIndex ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {openIndex === globalIndex && (
                          <div className="px-6 pb-6 text-muted-foreground border-t border-border">
                            {item.a}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
            <p className="text-muted-foreground mb-8">Can&apos;t find the answer you&apos;re looking for? Please contact our support team.</p>
            <a
              href="mailto:support@hireflow.ai"
              className="inline-block rounded-lg bg-primary text-white px-6 py-3 font-medium hover:shadow-lg transition-all"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
