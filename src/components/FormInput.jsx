import { useId } from 'react'

const control =
  'w-full rounded-md border bg-white px-3 text-sm placeholder:text-stone-400 focus:border-brand-500 dark:bg-stone-950'

// Label + control + error message. `as` can be "input", "select" or "textarea".
// `large` gives a taller field, used on the login page.
export default function FormInput({ label, error, as: Tag = 'input', large = false, className = '', ...props }) {
  const id = useId()
  const border = error ? 'border-red-600' : 'border-stone-300 dark:border-stone-700'
  const height = Tag === 'textarea' ? 'py-2' : large ? 'h-12' : 'h-10'

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Tag
        id={id}
        className={`${control} ${height} ${border}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
