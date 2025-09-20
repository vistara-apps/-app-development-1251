import React from 'react'
import { clsx } from 'clsx'

const cardVariants = {
  default: 'bg-bg-surface border border-gray-700 shadow-card',
  elevated: 'bg-bg-surface border border-gray-700 shadow-modal',
  transparent: 'bg-transparent border border-gray-700'
}

export default function Card({ 
  children, 
  className, 
  variant = 'default',
  onClick,
  ...props 
}) {
  return (
    <div 
      className={clsx(
        'rounded-lg p-6 transition-all duration-250',
        cardVariants[variant],
        onClick && 'cursor-pointer hover:border-gray-600',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}