const colors = {
  Saved: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  Applied: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  Interview: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  Offer: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
}

export default function Badge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${colors[status]}`}>
      {status}
    </span>
  )
}
