'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Navigation() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.nav
      className="fixed top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <motion.button
            onClick={scrollToTop}
            className="text-xl font-bold text-primary hover:text-primary/80 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            HireFlow AI
          </motion.button>

          <div className="hidden gap-8 md:flex">
            <Link href="/careers" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Careers
            </Link>
            <Link href="/pricing" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/faq" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              FAQ
            </Link>
            <motion.button
              onClick={scrollToTop}
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              About
            </motion.button>
          </div>

          <div className="flex gap-4">
            <Link href="/login" className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium text-white hover:shadow-lg transition-all">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
