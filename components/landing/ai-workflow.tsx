'use client'

import { motion } from 'framer-motion'
import {
  Upload,
  Brain,
  Zap,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Upload Jobs & Candidates',
    description: 'Post your job requirements and import candidate profiles',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Advanced ML models analyze skills, experience, and culture fit',
  },
  {
    icon: Zap,
    title: 'Smart Matching',
    description: 'Get ranked candidates with compatibility scores',
  },
  {
    icon: CheckCircle,
    title: 'Instant Insights',
    description: 'View detailed analysis and recommendations per candidate',
  },
]

export function AIWorkflow() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
            <span className="gradient-text">How Our AI Works</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            A four-step process that transforms your hiring
          </p>
        </motion.div>

        {/* Workflow steps */}
        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-8"
              >
                {/* Step number and icon */}
                <motion.div
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary glow-accent">
                    <Icon className="h-8 w-8 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-accent"
                      animate={{ scale: [1, 1.2], opacity: [1, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: 'loop',
                      }}
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-foreground/60">{step.description}</p>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:block"
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    <ArrowRight className="h-6 w-6 rotate-90 text-accent/50" />
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Benefits callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/10 to-secondary/10 p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground">
            Result: Quality Hires in 24 Hours
          </h3>
          <p className="mt-4 text-foreground/70">
            Our AI combines machine learning with human insight to deliver the best hiring outcomes
          </p>
        </motion.div>
      </div>
    </section>
  )
}
