import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { AuthContext } from './AuthContext.js'

// Fake login: only a name is stored, in this browser. There is no password.
export default function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('job-tracker:user', null)

  const login = (name) => setUser(name)
  const logout = () => setUser(null)

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}
