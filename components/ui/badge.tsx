interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  children: React.ReactNode
}

const variants = {
  default: 'bg-primary/10 text-primary',
  success: 'bg-green-500/10 text-green-700',
  warning: 'bg-yellow-500/10 text-yellow-700',
  error: 'bg-red-500/10 text-red-700',
  info: 'bg-blue-500/10 text-blue-700',
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  )
}
