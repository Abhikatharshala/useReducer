import React, { useReducer, useRef, useState } from 'react'
import "./App.css"

const initialState = []

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.payload }]
    case "remove":
      return state.slice(0, state.length - 1)
    case "clear":
      return []
    default:
      return state
  }
}

const App = () => {
  const inputRef = useRef()
  const [todos, dispatch] = useReducer(reducer, initialState)
  const [task, setTask] = useState('')

  const handleAdd = () => {
    if (task.trim() !== "") {
      dispatch({ type: "add", payload: task })
      setTask('')
      inputRef.current.focus()
    }
  }

  return (
    <div className="container">
      <h2>Todo App</h2>

      <input
        type='text'
        placeholder='Enter your Task'
        value={task}
        ref={inputRef}
        onChange={(e) => setTask(e.target.value)}
        className="task-input"
      />
      
      <button onClick={handleAdd} className="add-btn">Add Task</button>
      <button onClick={() => dispatch({ type: "remove" })} className="remove-btn">Remove Last Task</button>
      <button onClick={() => dispatch({ type: "clear" })} className="clear-btn">Clear All</button>

      <div className="task-list">
        {todos.map(todo => (
          <p key={todo.id}>{todo.text}</p>
        ))}
      </div>
    </div>
  )
}

export default App
