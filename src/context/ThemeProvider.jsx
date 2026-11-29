import { useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { ThemeContext } from './ThemeContext.js'

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('job-tracker:theme', 'light')

  // <html> lives outside React, so it is updated in an effect
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
}
