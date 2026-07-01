'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, type UserRole } from '@/lib/auth-context'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const { signup } = useAuth()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'candidate' as UserRole,
    companyName: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleRoleSelect = (role: UserRole) => {
    setFormData(prev => ({ ...prev, role }))
  }

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields')
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return
      }
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters')
        return
      }
      setError('')
      setStep(2)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
    await signup(
      formData.email,
      formData.password,
      formData.role,
      formData.name
    )

    alert(
      'Account created successfully! Please check your email to verify your account before logging in.'
    )

    router.push('/login')
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'Signup failed.')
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
            <p className="mt-2 text-foreground/60">Create your account</p>
          </div>

          {/* Progress indicator */}
          <div className="mb-8 flex gap-2">
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-smooth ${
                  s <= step ? 'bg-accent' : 'bg-white/10'
                }`}
              />
            ))}
          </div>

          {step === 1 ? (
            // Step 1: Email & Password
            <form className="space-y-4">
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
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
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
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>

              <motion.button
                type="button"
                onClick={handleNextStep}
                className="w-full rounded-lg bg-gradient-to-r from-accent to-secondary py-2.5 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Next <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          ) : (
            // Step 2: Role Selection
            <form onSubmit={handleSignup} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-3">
                  I am a...
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { role: 'candidate' as const, label: 'Job Seeker' },
                    { role: 'recruiter' as const, label: 'Recruiter' },
                  ].map(({ role, label }) => (
                    <motion.button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSelect(role)}
                      className={`relative py-4 px-4 rounded-lg font-medium transition-smooth ${
                        formData.role === role
                          ? 'bg-gradient-to-r from-accent to-secondary text-white'
                          : 'glass text-foreground hover:bg-white/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {label}
                      {formData.role === role && (
                        <CheckCircle className="absolute top-2 right-2 h-5 w-5" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {formData.role === 'recruiter' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <label className="block text-sm font-medium text-foreground/80 mb-2">
                    Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Your company name"
                    className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none transition-colors"
                  />
                </motion.div>
              )}

              <div className="flex gap-3">
                <motion.button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-lg glass py-2.5 font-semibold text-foreground transition-smooth hover:bg-white/10"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back
                </motion.button>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 rounded-lg bg-gradient-to-r from-accent to-secondary py-2.5 font-semibold text-white transition-smooth hover:shadow-lg hover:shadow-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? 'Creating account...' : 'Create account'}
                </motion.button>
              </div>
            </form>
          )}

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-foreground/60">
            Already have an account?{' '}
            <Link href="/login" className="text-accent hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </main>
  )
}
