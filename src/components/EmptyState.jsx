export default function EmptyState({ title, message, children }) {
  return (
    <div className="rounded-lg border border-dashed border-stone-300 px-6 py-12 text-center dark:border-stone-700">
      <h2 className="text-lg font-semibold">{title}</h2>
      {message && (
        <p className="mx-auto mt-1 max-w-md text-sm text-stone-500 dark:text-stone-400">{message}</p>
      )}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}
