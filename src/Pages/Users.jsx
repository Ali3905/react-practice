import React from 'react'
import UserCard from '../UserCard.jsx'

const users = [
    {name: 'John Doe', email: "johndoe@gmail.com"},
    {name: 'Jane Doe', email: "johndoe@gmail.com"}
]

const Users = () => {
  return (
    <div>
        {users.map((user) => {
            return <UserCard key={user.id} user={user} />       
        })}
    </div>
  )
}

export default Users