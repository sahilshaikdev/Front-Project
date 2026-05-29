import { useState } from 'react'
import './TodoForm.css'

function TodoForm({ onAddTask }) {
  const [task, setTask] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = task.trim()
    if (!trimmed) return
    onAddTask(trimmed, date)
    setTask('')
    setDate('')
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="inputs-group">
        <input
          type="text"
          placeholder="Add a new task"
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      <button type="submit" className="primary">
        Add Task
      </button>
    </form>
  )
}

export default TodoForm