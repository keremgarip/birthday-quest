import { motion, useReducedMotion } from 'motion/react'

const variants = {
  primary: `
    bg-quest-primary
    text-quest-button-text
    hover:brightness-110
  `,
  secondary: `
    bg-quest-surface
    text-quest-text
    border border-quest-border
    hover:border-quest-primary
  `,
  ghost: `
    bg-transparent
    text-quest-primary
    hover:bg-quest-primary/10
  `,
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      {...props}
      type={type}
      disabled={disabled}
      whileHover={
        disabled || reduceMotion ? undefined : { scale: 1.03 }
      }
      whileTap={
        disabled || reduceMotion ? undefined : { scale: 0.97 }
      }
      transition={{ duration: 0.15 }}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-heading font-semibold
        transition-colors
        disabled:cursor-not-allowed
        disabled:opacity-40
        ${variants[variant] ?? variants.primary}
        ${sizes[size] ?? sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </motion.button>
  )
}

export default Button