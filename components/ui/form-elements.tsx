'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

export function FormField({ label, error, required, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export function TextInput({ error, className, ...props }: TextInputProps) {
  return (
    <input
      {...props}
      className={`input-base ${error ? 'border-red-500/50 focus:ring-red-500/50' : ''} ${className || ''}`}
    />
  )
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export function TextArea({ error, className, ...props }: TextAreaProps) {
  return (
    <textarea
      {...props}
      className={`input-base ${error ? 'border-red-500/50 focus:ring-red-500/50' : ''} ${className || ''}`}
    />
  )
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { label: string; value: string }[]
  error?: boolean
}

export function Select({ options, error, className, ...props }: SelectProps) {
  return (
    <select
      {...props}
      className={`input-base ${error ? 'border-red-500/50 focus:ring-red-500/50' : ''} ${className || ''}`}
    >
      {options.map(({ label, value }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        {...props}
        className={`h-4 w-4 rounded border-border cursor-pointer accent-primary ${className || ''}`}
      />
      <label className="text-sm font-medium text-foreground cursor-pointer">{label}</label>
    </div>
  )
}

interface FormSubmitProps {
  isLoading?: boolean
  disabled?: boolean
  children: ReactNode
}

export function FormSubmit({ isLoading, disabled, children }: FormSubmitProps) {
  return (
    <motion.button
      type="submit"
      disabled={isLoading || disabled}
      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}
