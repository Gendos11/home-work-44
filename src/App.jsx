import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const { theme, toggleTheme } = useContext(AppContext)
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <div className={`app app--${theme}`}>
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Global context demo</p>
          <h1 className="app__title">Team directory</h1>
          <p className="app__subtitle">
            Shared data flows through context, even several levels deep.
          </p>
        </div>
        <button className="app__button" type="button" onClick={toggleTheme}>
          Switch to {nextTheme} mode
        </button>
      </header>
      <Dashboard />
    </div>
  )
}

export default App
