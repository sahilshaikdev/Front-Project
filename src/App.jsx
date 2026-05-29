import { useMemo, useState } from 'react'
import './App.css'
import Header from './Components/Header'
import TodoForm from './Components/TodoForm'
import TodoList from './Components/TodoList'

const initialTasks = [
  { id: 1, text: 'jabir chuthiya', date: 'Today', done: false },
  { id: 2, text: 'Review task checklist', date: 'Tomorrow', done: true },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState('all')

  const counts = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.done).length
    const pending = total - done
    return { total, done, pending }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.done)
    if (filter === 'completed') return tasks.filter((task) => task.done)
    return tasks
  }, [tasks, filter])

  const addTask = (text, date) => {
    setTasks((current) => [
      ...current,
      { id: Date.now(), text, date: date || 'No date', done: false },
    ])
  }

  const toggleDone = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const updateTask = (id, newText) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, text: newText } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main className="app-container">
      <Header />

      <section className="todo-card">
        <TodoForm onAddTask={addTask} />

        <TodoList
          tasks={filteredTasks}
          filter={filter}
          counts={counts}
          onSetFilter={setFilter}
          onToggleDone={toggleDone}
          onEditTask={updateTask}
          onDeleteTask={deleteTask}
        />
      </section>
    </main>
  )
}

export default App