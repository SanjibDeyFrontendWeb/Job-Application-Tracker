// The mark is a "J" rising into an arrow. The same drawing is the favicon.
export default function Logo({ onDark = false }) {
  const gradient = onDark
    ? 'from-orange-400 to-yellow-300'
    : 'from-orange-600 to-amber-500 dark:from-orange-400 dark:to-yellow-300'

  return (
    <span className="group/logo flex items-center gap-2.5">
      <img
        src="/favicon.svg"
        alt=""
        className="size-9 drop-shadow-md transition-transform duration-300 group-hover/logo:-rotate-6 group-hover/logo:scale-110 motion-reduce:transition-none"
      />
      <span className="flex gap-1 text-xl font-extrabold tracking-wide">
        Job
        <span className={`bg-linear-to-r bg-clip-text text-transparent ${gradient}`}>Tracker</span>
      </span>
    </span>
  )
}
