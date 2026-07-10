import React from 'react'

const UserCard = ({ user }) => {
  return (
    <div key={user.id}>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
    </div>
  )
}

export default UserCard