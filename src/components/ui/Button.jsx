import React from 'react'
import { clsx } from 'clsx'

const buttonVariants = {
  primary: 'bg-primary hover:bg-primary/90 text-white',
  secondary: 'bg-bg-surface border border-gray-700 hover:border-gray-600 text-text-primary',
  accent: 'gradient-bg hover:opacity-90 text-white',
  ghost: 'hover:bg-gray-800 text-text-primary',
  danger: 'bg-red-600 hover:bg-red-700 text-white'
}

const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base'
}

export default function Button({ 
  children, 
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  loading,
  ...props 
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : null}
      {children}
    </button>
  )
}