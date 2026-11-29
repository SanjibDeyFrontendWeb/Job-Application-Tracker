import { useEffect, useState } from 'react'

// Counts from zero up to `value`
export default function CountUp({ value, duration = 1200 }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let frame

    function tick(now) {
      const progress = still ? 1 : Math.min((now - start) / duration, 1)
      setShown(Math.round(value * (1 - (1 - progress) ** 3))) // fast, then slow
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  return shown
}
