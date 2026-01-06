import { memo, useContext } from 'react'
import { AppContext } from '../context/AppContext'

const UserList = memo(function UserList() {
  const { users, selectedUserId, selectUser } = useContext(AppContext)

  return (
    <div className="user-list">
      <h3 className="user-list__title">Available people</h3>
      <ul className="user-list__items">
        {users.map((user) => {
          const isActive = user.id === selectedUserId

          return (
            <li key={user.id} className="user-list__item">
              <button
                className={`user-list__button${isActive ? ' is-active' : ''}`}
                type="button"
                onClick={() => selectUser(user.id)}
              >
                <span className="user-list__name">{user.name}</span>
                <span className="user-list__role">{user.role}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
})

export default UserList
