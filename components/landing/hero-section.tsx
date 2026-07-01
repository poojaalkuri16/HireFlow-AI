'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AntiGravityCanvas } from '@/components/ui/particle-effect-for-hero'
import Link from 'next/link'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Particle Effect Background */}
      <AntiGravityCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 min-h-screen flex flex-col pointer-events-none">
        <motion.div
          className="flex flex-1 flex-col items-center justify-center gap-8 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2"
          >
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-sm text-foreground/80">AI-Powered Recruitment</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-6xl font-bold tracking-tight lg:text-7xl text-balance">
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Transform Your Hiring
            </span>
            <br />
            <span className="text-foreground">with AI Intelligence</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-xl text-foreground/70"
          >
            Match perfect candidates in seconds, not weeks. Our AI analyzes thousands of profiles to find your ideal hire—smarter, faster, and more precise.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:flex-row pointer-events-auto"
          >
            <Link href="/signup">
              <motion.button
                className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-8 py-4 font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/40"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </Link>

            <Link href="/signup">
              <motion.button
                className="inline-flex items-center gap-2 rounded-lg border border-primary/30 px-8 py-4 font-semibold text-foreground transition-all duration-300 hover:bg-primary/10 hover:border-primary/60"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Demo
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-8 pt-8"
          >
            {[
              { value: '10K+', label: 'Candidates Analyzed' },
              { value: '95%', label: 'Match Accuracy' },
              { value: '24h', label: 'Avg Hiring Time' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
