// One colour per status, used by badges, tabs and the dashboard pipeline
export const statusDot = {
  Saved: 'bg-stone-400',
  Applied: 'bg-sky-600',
  Interview: 'bg-amber-500',
  Offer: 'bg-emerald-600',
  Rejected: 'bg-rose-500',
}

// The address of the applications list, filtered to one status
export function statusPath(status) {
  return status === 'All' ? '/applications' : `/applications?status=${status}`
}
