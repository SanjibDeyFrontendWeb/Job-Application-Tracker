import { useId } from 'react'

const control =
  'w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-950'

// Label + control + error message. `as` can be "input", "select" or "textarea".
export default function FormInput({ label, error, as: Tag = 'input', className = '', ...props }) {
  const id = useId()
  const border = error ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <Tag
        id={id}
        className={`${control} ${border}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
