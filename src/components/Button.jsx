import { Link } from 'react-router'

const variants = {
  primary:
    'bg-brand-700 text-white shadow-sm hover:bg-brand-600 hover:shadow-md dark:bg-brand-300 dark:text-brand-900 dark:hover:bg-brand-100',
  accent: 'bg-accent-500 text-stone-950 shadow-sm hover:bg-accent-300 hover:shadow-md',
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
