'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Briefcase,
  CheckCircle,
  User,
  LogOut,
} from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { label: 'Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard },
  { label: 'Browse Jobs', href: '/candidate/jobs', icon: Briefcase },
  { label: 'Applications', href: '/candidate/applications', icon: CheckCircle },
  { label: 'Profile', href: '/candidate/profile', icon: User },
]

export function CandidateSidebar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-64 glass sticky top-0 h-screen overflow-y-auto border-r border-white/10 p-6 flex flex-col"
    >
      {/* Logo */}
      <Link href="/">
        <motion.h1
          className="text-2xl font-bold gradient-text cursor-pointer mb-8"
          whileHover={{ scale: 1.05 }}
        >
          HireFlow
        </motion.h1>
      </Link>

      {/* User info */}
      <motion.div
        className="glass rounded-lg p-4 mb-6"
        whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent to-secondary" />
          <div>
            <p className="text-sm font-semibold text-foreground truncate">
              {user?.name}
            </p>
            <p className="text-xs text-foreground/60 truncate capitalize">
              {user?.role}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-smooth cursor-pointer ${
                  isActive
                    ? 'bg-white/10 text-accent'
                    : 'text-foreground/70 hover:bg-white/10 hover:text-accent'
                }`}
                whileHover={{ paddingLeft: isActive ? 16 : 20 }}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Logout button */}
      <motion.button
        onClick={handleLogout}
        className="flex w-full items-center gap-3 rounded-lg border border-red-500/30 px-4 py-3 text-sm font-medium text-red-400 transition-smooth hover:bg-red-500/10"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <LogOut className="h-5 w-5" />
        <span>Sign Out</span>
      </motion.button>
    </motion.div>
  )
}
