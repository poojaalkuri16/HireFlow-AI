'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'VP of Talent',
    company: 'TechCorp',
    quote:
      'HireFlow AI reduced our hiring time from 6 weeks to 3 days. The quality of matches is exceptional.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'Recruiting Manager',
    company: 'StartupHub',
    quote:
      'The best investment we made. Our team is more productive and we hire better candidates.',
    rating: 5,
  },
  {
    name: 'Maria Rodriguez',
    role: 'HR Director',
    company: 'Global Solutions',
    quote:
      'Eliminates bias and gets to the right candidates faster. Highly recommend.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'Head of Recruiting',
    company: 'Fortune 500 Co',
    quote:
      'Enterprise features are solid. Support team is incredibly responsive. Perfect for large scale hiring.',
    rating: 5,
  },
]

export function Testimonials() {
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
            <span className="gradient-text">Loved by Recruiters</span>
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            See what industry leaders say about HireFlow AI
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group card-premium cursor-pointer p-8"
              whileHover={{ translateY: -4 }}
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, j) => (
                    <Star
                      key={j}
                      className="h-5 w-5 fill-accent text-accent"
                    />
                  ))}
              </div>

              {/* Quote */}
              <p className="mb-6 text-lg text-foreground/90 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {testimonial.name}
                </p>
                <p className="text-sm text-foreground/60">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-center gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-8"
        >
          <p className="text-center text-sm text-foreground/70">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {['TechCorp', 'StartupHub', 'Global Solutions', 'Fortune 500'].map(
              (brand, i) => (
                <motion.div
                  key={i}
                  className="text-lg font-semibold text-foreground/40 hover:text-accent transition-colors cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                >
                  {brand}
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
