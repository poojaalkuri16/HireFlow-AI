'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'

export function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2"
            whileHover={{ scale: 1.05 }}
          >
            <CheckCircle className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground/80">14-day free trial, no credit card</span>
          </motion.div>

          <h2 className="text-5xl font-bold tracking-tight lg:text-6xl text-balance">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Ready to transform
            </span>
            <br />
            <span className="text-foreground">your hiring process?</span>
          </h2>

          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of companies already using HireFlow AI to hire smarter, faster, and better.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <motion.button
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-primary to-secondary px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-primary/40"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>

            <motion.button
              className="inline-flex items-center gap-2 rounded-lg border border-primary/30 px-8 py-4 font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Demo
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-col gap-4"
          >
            <p className="text-sm text-foreground/60">Trusted by leading companies worldwide</p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-foreground/40">
              <span>ISO 27001 Certified</span>
              <span>•</span>
              <span>SOC 2 Compliant</span>
              <span>•</span>
              <span>GDPR Ready</span>
              <span>•</span>
              <span>99.99% Uptime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
