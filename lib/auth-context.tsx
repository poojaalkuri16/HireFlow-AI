'use client'

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { supabase } from '@/lib/supabase'

export type UserRole = 'candidate' | 'recruiter'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean

  signup: (
    email: string,
    password: string,
    role: UserRole,
    fullName?: string
  ) => Promise<void>

  login: (
    email: string,
    password: string,
    role: UserRole
  ) => Promise<void>

  logout: () => Promise<void>

  switchRole: (role: UserRole) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const storedRole =
          (localStorage.getItem('hireflow_role') as UserRole) ||
          'candidate'

        setUser({
          id: user.id,
          name:
            user.user_metadata?.full_name ||
            user.email?.split('@')[0] ||
            'User',
          email: user.email || '',
          role: storedRole,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`,
        })
      }

      setIsLoading(false)
    }

    loadUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const storedRole =
          (localStorage.getItem('hireflow_role') as UserRole) ||
          'candidate'

        setUser({
          id: session.user.id,
          name:
            session.user.user_metadata?.full_name ||
            session.user.email?.split('@')[0] ||
            'User',
          email: session.user.email || '',
          role: storedRole,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.email}`,
        })
      } else {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signup = async (
    email: string,
    password: string,
    role: UserRole,
    fullName?: string
  ) => {
    setIsLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || '',
        },
      },
    })

    if (error) {
      setIsLoading(false)
      throw error
    }

    localStorage.setItem('hireflow_role', role)

    setIsLoading(false)
  }

  const login = async (
    email: string,
    password: string,
    role: UserRole
  ) => {
    setIsLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setIsLoading(false)
      throw error
    }

    localStorage.setItem('hireflow_role', role)

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      setUser({
        id: user.id,
        name:
          user.user_metadata?.full_name ||
          user.email?.split('@')[0] ||
          'User',
        email: user.email || '',
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`,
      })
    }

    setIsLoading(false)
  }

  const logout = async () => {
    await supabase.auth.signOut()
    localStorage.removeItem('hireflow_role')
    setUser(null)
  }

  const switchRole = (role: UserRole) => {
    localStorage.setItem('hireflow_role', role)

    if (user) {
      setUser({
        ...user,
        role,
      })
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        signup,
        login,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}