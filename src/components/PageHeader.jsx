export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold break-words sm:text-3xl">{title}</h1>
        {/* A short band of the three brand colours */}
        <span aria-hidden="true" className="mt-2 block h-1.5 w-20 rounded-full bg-linear-to-r from-lime-400 via-accent-500 to-brand-600" />
        {subtitle && <p className="mt-2 text-stone-500 dark:text-stone-400">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  )
}
