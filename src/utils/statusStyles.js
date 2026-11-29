// One colour per status, used by badges, tabs and the dashboard pipeline
export const statusDot = {
  Saved: 'bg-acai',
  Applied: 'bg-cobalt dark:bg-sky-400',
  Interview: 'bg-accent-500',
  Offer: 'bg-brand-500',
  Rejected: 'bg-carnation',
}

// Soft backgrounds for the dashboard pipeline
export const statusTint = {
  Saved: 'bg-violet-100 dark:bg-violet-950',
  Applied: 'bg-blue-100 dark:bg-blue-950',
  Interview: 'bg-accent-100 dark:bg-orange-950',
  Offer: 'bg-brand-100 dark:bg-brand-900',
  Rejected: 'bg-rose-100 dark:bg-rose-950',
}

// The address of the applications list, filtered to one status
export function statusPath(status) {
  return status === 'All' ? '/applications' : `/applications?status=${status}`
}
