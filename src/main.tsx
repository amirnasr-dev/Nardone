import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { useThemeStore } from './hooks/useThemeStore'
import '../style.css'

const root = document.getElementById('root')
if (root) {
  const applyTheme = (theme: ReturnType<typeof useThemeStore.getState>['theme']) => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'only light'
  }

  applyTheme(useThemeStore.getState().theme)
  const unsubscribeTheme = useThemeStore.subscribe((state, previous) => {
    if (state.theme !== previous.theme) applyTheme(state.theme)
  })
  import.meta.hot?.dispose(unsubscribeTheme)

  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}


