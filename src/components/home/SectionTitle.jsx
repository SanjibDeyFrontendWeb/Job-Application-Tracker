export default function SectionTitle({ eyebrow, title, text, center = false, onDark = false }) {
  return (
    <div className={`mb-8 max-w-2xl ${center ? 'mx-auto text-center' : ''} ${onDark ? 'text-white' : ''}`}>
      <p className={`text-sm font-bold ${onDark ? 'text-lime-400' : 'text-accent-700 dark:text-accent-300'}`}>{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-stone-600 dark:text-stone-300">{text}</p>}
    </div>
  )
}
