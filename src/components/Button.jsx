import { Link } from 'react-router'

const variants = {
  primary:
    'bg-brand-600 text-white shadow-sm hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 dark:bg-brand-300 dark:text-brand-900 dark:hover:bg-brand-100',
  lime: 'bg-lime-400 text-ink hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30',
  glass: 'border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-ink',
  accent: 'bg-accent-500 text-ink shadow-sm hover:bg-accent-300 hover:shadow-lg hover:shadow-accent-500/30',
  secondary:
    'border border-stone-300 bg-white text-stone-900 hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:text-brand-300',
  ghost:
    'text-stone-600 hover:bg-brand-50 hover:text-brand-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

// Pass `to` to get a router link that looks like a button
export default function Button({
  to,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition duration-200 active:scale-[0.98] disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return <Link to={to} className={classes} {...props} />
  }
  return <button type={type} className={classes} {...props} />
}
