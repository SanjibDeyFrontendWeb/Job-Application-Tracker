export default function EmptyState({ icon = '📭', title, message, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="text-4xl" aria-hidden="true">
        {icon}
      </div>
      <h2 className="mt-3 text-lg font-semibold">{title}</h2>
      {message && (
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">{message}</p>
      )}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  )
}
