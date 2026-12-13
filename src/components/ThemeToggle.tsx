import { useState } from 'react'

export function ThemeToggle() {
  // The inline script in index.html has already picked the theme.
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  function toggleTheme() {
    const nextIsDark = !isDark
    document.documentElement.classList.toggle('dark', nextIsDark)
    setIsDark(nextIsDark)
    try {
      localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
    } catch {
      // Storage is blocked: the theme still changes but is not remembered.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
    >
      {isDark ? 'Light theme' : 'Dark theme'}
    </button>
  )
}
