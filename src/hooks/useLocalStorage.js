import { useEffect, useState } from 'react'

// Works like useState, but the value survives a page refresh.
export function useLocalStorage(key, initialValue) {
  // The function form means localStorage is read only on the first render
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      return initialValue // corrupted or blocked storage
    }
  })

  // Write back whenever the value (or the key) changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked: the app keeps working in memory
    }
  }, [key, value])

  return [value, setValue]
}
