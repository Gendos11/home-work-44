import { createContext, useMemo, useState } from 'react'

const initialUsers = [
  { id: 'u1', name: 'Olena Kovalenko', role: 'Product Designer' },
  { id: 'u2', name: 'Taras Shevchenko', role: 'Frontend Engineer' },
  { id: 'u3', name: 'Iryna Bondar', role: 'QA Analyst' },
]

const defaultContext = {
  users: initialUsers,
  theme: 'light',
  selectedUserId: initialUsers[0].id,
  toggleTheme: () => {},
  selectUser: () => {},
}

export const AppContext = createContext(defaultContext)

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [users] = useState(initialUsers)
  const [selectedUserId, setSelectedUserId] = useState(initialUsers[0].id)

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const selectUser = (userId) => {
    setSelectedUserId(userId)
  }

  const value = useMemo(
    () => ({
      users,
      theme,
      selectedUserId,
      toggleTheme,
      selectUser,
    }),
    [users, theme, selectedUserId],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
