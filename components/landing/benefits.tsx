'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export function Benefits() {
  const benefits = [
    'Hire 80% faster than traditional recruiting',
    'Reduce hiring costs by up to 60%',
    'Improve quality of hires with AI matching',
    'Access to 10M+ pre-screened candidates',
    'Enterprise-grade security & compliance',
    'Dedicated support team',
    '24/7 platform availability',
    'Custom integrations available',
  ]

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
              <span className="gradient-text">Why Recruiters Choose</span>
              <br />
              <span className="text-foreground">HireFlow AI</span>
            </h2>
            <p className="mt-6 text-lg text-foreground/70">
              Join thousands of companies transforming their hiring process. From startups to Fortune 500 companies, teams trust HireFlow AI to deliver exceptional results.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-8 flex gap-4"
            >
              <motion.button
                className="rounded-lg bg-gradient-to-r from-accent to-secondary px-8 py-3 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </motion.button>
              <motion.button
                className="rounded-lg border border-accent/30 px-8 py-3 font-semibold text-foreground transition-smooth hover:bg-accent/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right side - Benefits list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass group flex items-start gap-3 p-4 cursor-pointer"
                whileHover={{ translateY: -2 }}
              >
                <Check className="mt-1 h-5 w-5 flex-shrink-0 text-accent group-hover:scale-110 transition-transform" />
                <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
