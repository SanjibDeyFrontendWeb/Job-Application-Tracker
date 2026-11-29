export default function Card({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag
      className={`rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 ${className}`}
    >
      {children}
    </Tag>
  )
}
