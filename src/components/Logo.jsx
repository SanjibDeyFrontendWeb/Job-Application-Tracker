// The mark: a briefcase with a tick. The same drawing is used for the favicon.
export default function Logo({ onDark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" className="size-8" />
      <span className="text-lg font-bold tracking-tight">
        Job<span className={onDark ? 'text-lime-400' : 'text-brand-600 dark:text-brand-300'}>Tracker</span>
      </span>
    </span>
  )
}
