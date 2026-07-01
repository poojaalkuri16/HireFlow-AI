'use client'

import { motion } from 'framer-motion'
import {
  Sparkles,
  BarChart3,
  Shield,
  Users,
  MessageSquare,
  Zap,
  Clock,
  TrendingUp,
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Intelligent Matching',
    description: 'AI learns your hiring preferences to suggest better matches over time',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Visualize your hiring pipeline and identify bottlenecks instantly',
  },
  {
    icon: Shield,
    title: 'Bias-Free Hiring',
    description: 'Our AI removes unconscious bias from the screening process',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Built-in tools for seamless communication between hiring teams',
  },
  {
    icon: MessageSquare,
    title: 'Automated Interviews',
    description: 'Conduct initial screening with AI-powered video analysis',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process thousands of candidates in seconds with zero latency',
  },
  {
    icon: Clock,
    title: 'Time Saving',
    description: 'Reduce hiring cycle by up to 80% compared to traditional methods',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Forecast hiring trends and prepare your pipeline in advance',
  },
]

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="relative py-24" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight lg:text-5xl text-balance">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Powerful Features
            </span>
            <br />
            <span className="text-foreground">Built for Modern Recruiters</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to hire the best talent, powered by AI
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group rounded-lg border border-border bg-card p-6 cursor-pointer hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                whileHover={{ translateY: -8 }}
              >
                <motion.div
                  className="mb-4 inline-flex rounded-lg bg-gradient-to-br from-primary to-secondary p-3 shadow-lg shadow-primary/20"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className="h-6 w-6 text-white" />
                </motion.div>
                <h3 className="mb-2 font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
