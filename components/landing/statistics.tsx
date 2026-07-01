'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function Counter({ from = 0, to }: { from?: number; to: number }) {
  const [count, setCount] = useState(from)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    const increment = (to - from) / steps

    let current = from
    const timer = setInterval(() => {
      current += increment
      setCount(Math.min(Math.floor(current), to))
      if (current >= to) clearInterval(timer)
    }, stepDuration)

    return () => clearInterval(timer)
  }, [from, to])

  if (!isClient) return <span>{from}</span>
  return <span>{count.toLocaleString()}</span>
}

export function Statistics() {
  const stats = [
    { label: 'Companies Hiring', value: 5000 },
    { label: 'Positions Filled', value: 50000 },
    { label: 'Days Saved per Hire', value: 18 },
    { label: 'Avg Match Accuracy', value: 94 },
  ]

  return (
    <section className="border-t border-border bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                <Counter to={stat.value} />
                {stat.label.includes('Days') ? '' : stat.label.includes('Accuracy') ? '%' : '+'}
              </div>
              <p className="text-sm sm:text-base text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
