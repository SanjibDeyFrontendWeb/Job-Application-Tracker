import { useState } from 'react'

// Company logo, falling back to the first letter of the name
export default function CompanyAvatar({ name, logo }) {
  const [failed, setFailed] = useState(false)

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="size-11 shrink-0 rounded-xl border border-slate-200 bg-white object-contain dark:border-slate-700"
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-100 text-lg font-bold text-indigo-700 uppercase dark:bg-indigo-500/20 dark:text-indigo-300"
    >
      {name.charAt(0)}
    </span>
  )
}
