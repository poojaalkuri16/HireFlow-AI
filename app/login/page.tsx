'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, type UserRole } from '@/lib/auth-context'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('candidate')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await login(email, password, role)
      router.push(role === 'candidate' ? '/candidate/dashboard' : '/recruiter/dashboard')
    } catch (err) {
      setError('Login failed. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8 md:p-10">
          {/* Header */}
          <div className="mb-8 text-center">
            <Link href="/">
              <motion.h1
                className="text-3xl font-bold gradient-text cursor-pointer hover:opacity-80 transition-opacity"
                whileHover={{ scale: 1.05 }}
              >
                HireFlow AI
              </motion.h1>
            </Link>
            <p className="mt-2 text-foreground/60">Sign in to your account</p>
          </div>

          {/* Role selector */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            {(['candidate', 'recruiter'] as const).map((r) => (
              <motion.button
                key={r}
                onClick={() => setRole(r)}
                className={`py-2 px-4 rounded-lg font-medium transition-smooth capitalize ${
                  role === r
                    ? 'bg-gradient-to-r from-accent to-secondary text-white'
                    : 'glass text-foreground hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {r}
              </motion.button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg bg-red-500/20 border border-red-500/30 p-3 text-sm text-red-200"
              >
                {error}
              </motion.div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
                required
              />
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-gradient-to-r from-accent to-secondary py-2.5 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </motion.button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-foreground/60">
            Demo login: Use any email and password
          </p>
        </div>
      </motion.div>
    </main>
  )
}
