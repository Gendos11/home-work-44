import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext'

const UserProfile = memo(function UserProfile() {
  const { users, selectedUserId, theme } = useContext(AppContext)
  const activeUser = users.find((user) => user.id === selectedUserId)

  return (
    <div className="user-profile">
      <h3 className="user-profile__title">Profile preview</h3>
      {activeUser ? (
        <div className="user-profile__card">
          <p className="user-profile__name">{activeUser.name}</p>
          <p className="user-profile__role">{activeUser.role}</p>
          <p className="user-profile__meta">Theme: {theme}</p>
        </div>
      ) : (
        <p className="user-profile__empty">Select a team member to preview.</p>
      )}
    </div>
  )
})

export default UserProfile
