import Icon from './Icon.jsx'

export default function SearchInput({ label, value, onChange, placeholder, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-stone-400">
        <Icon name="search" />
      </span>
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-md border border-stone-300 bg-white pr-3 pl-9 text-sm placeholder:text-stone-400 focus:border-brand-500 dark:border-stone-700 dark:bg-stone-900"
      />
    </div>
  )
}
