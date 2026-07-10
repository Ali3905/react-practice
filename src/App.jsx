import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  const [todos, setTodos] = useState([])

  const [formData, setFormData] = useState({
    title: '',
    completed: false
  })

  useEffect(()=>{
    const fetchTodos = async () => {
      const res = await axios({
        method: 'GET',
        url: 'https://jsonplaceholder.typicode.com/todos',
      })

      setTodos(res.data)
      console.log(res.data)
    }

    fetchTodos()

  }, [])


  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await axios({
      method: 'POST',
      url: 'https://jsonplaceholder.typicode.com/todos',
      data: formData
    })

    alert('Todo added successfully')
  } 

  return (
    <div>
      {/* {todos.map((todo) => {
        return <div key={todo.id}>
          <h2>{todo.title}</h2>
          <p>Completed: {todo.completed ? 'Yes' : 'No'}</p>
        </div>
      })} */}

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder='Enter todo' onChange={(e)=>setFormData({...formData, title: e.target.value})}  />
          <input type="checkbox" onChange={(e)=>setFormData({...formData, completed: e.target.checked})} />

          <button type='submit'>Add Todo</button>
        </form>

    </div>
  )
}

export default App