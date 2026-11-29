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
        className="size-10 shrink-0 rounded-md border border-stone-200 bg-white object-contain dark:border-stone-700"
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-md bg-stone-200 font-semibold text-stone-600 uppercase dark:bg-stone-800 dark:text-stone-300"
    >
      {name.charAt(0)}
    </span>
  )
}
