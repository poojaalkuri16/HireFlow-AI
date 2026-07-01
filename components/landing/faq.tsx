'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'How does HireFlow AI match candidates?',
    answer:
      'Our AI analyzes over 50 data points including skills, experience, education, work style, and company culture fit to create intelligent matches.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes! We offer a 14-day free trial with full access to all features. No credit card required.',
  },
  {
    question: 'How is candidate data protected?',
    answer:
      'We use enterprise-grade encryption, regular security audits, and comply with GDPR, CCPA, and other data regulations.',
  },
  {
    question: 'Can I integrate with our existing HRIS?',
    answer:
      'Absolutely. We integrate with most popular HRIS platforms including Workday, SuccessFactors, and BambooHR.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'We provide 24/7 chat support, email, and a dedicated account manager for enterprise customers.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'You can be up and running in under 2 hours. Our onboarding team will guide you through every step.',
  },
]

export function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Everything you need to know about HireFlow AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, staggerChildren: 0.05 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass group overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between p-6 hover:bg-white/5 transition-colors"
              >
                <h3 className="text-left font-semibold text-foreground group-hover:text-accent transition-colors">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{
                    rotate: expandedIndex === index ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-accent flex-shrink-0" />
                </motion.div>
              </button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: expandedIndex === index ? 'auto' : 0,
                  opacity: expandedIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border-t border-white/10"
              >
                <p className="p-6 text-foreground/70">{faq.answer}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/10 to-secondary/10 p-8 text-center"
        >
          <p className="text-lg text-foreground">
            Can&apos;t find what you&apos;re looking for?
          </p>
          <motion.button
            className="mt-4 rounded-lg bg-gradient-to-r from-accent to-secondary px-6 py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
