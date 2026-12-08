import { useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'
const LIGHT = 'light'
const DARK = 'dark'

const readSessionTheme = () => {
  try {
    const storedTheme = window.sessionStorage.getItem(STORAGE_KEY)
    return storedTheme === LIGHT || storedTheme === DARK ? storedTheme : null
  } catch {
    return null
  }
}

const saveSessionTheme = (theme) => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked; the toggle still works for this page view.
  }
}

function useTheme() {
  const [theme, setTheme] = useState(() => readSessionTheme() ?? DARK)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === DARK ? LIGHT : DARK

    setTheme(nextTheme)
    saveSessionTheme(nextTheme)
  }

  return {
    theme,
    toggleTheme,
  }
}

export default useTheme
