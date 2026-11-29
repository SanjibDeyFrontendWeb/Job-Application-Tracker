import { AuthContext } from './AuthContext.js'

const STORAGE_KEY = 'job-tracker:user'

export default function AuthProvider({ children }) {
  // TODO 1: replace this line with useState.
  // Its starting value is the name saved in localStorage under STORAGE_KEY,
  // or null if nothing is saved. Pass useState a function, so localStorage
  // is read only on the first render.
  const user = null

  function login(name) {
    // TODO 2: save the name in state AND in localStorage.
    console.log('login is not written yet:', name, STORAGE_KEY)
  }

  function logout() {
    // TODO 3: clear the name from state AND from localStorage.
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}
