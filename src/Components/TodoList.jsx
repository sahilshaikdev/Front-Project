import './TodoList.css'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

function TodoList({
  tasks,
  filter,
  counts,
  onSetFilter,
  onToggleDone,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <div className="todo-panel">
      <div className="stats-row">
        <span>
          Done: <strong>{counts.done}</strong>
        </span>
        <span>
          Pending: <strong>{counts.pending}</strong>
        </span>
        <span>
          Total: <strong>{counts.total}</strong>
        </span>
      </div>

      <div className="tabs">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            className={item.value === filter ? 'tab active' : 'tab'}
            onClick={() => onSetFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {tasks.length === 0 ? (
          <li className="empty-state">No tasks match this filter.</li>
        ) : (
          tasks.map((task) => (
            <li
              key={task.id}
              className={`todo-item${task.done ? ' completed' : ''}`}
            >
              <label className="task-checkbox">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => onToggleDone(task.id)}
                />
                <span className="checkbox-custom" />
              </label>

              <div className="task-body">
                <p className="task-title">{task.text}</p>
                <p className="task-date">{task.date}</p>
              </div>

              <div className="task-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    const updated = prompt('Update task text', task.text)
                    if (updated !== null && updated.trim() !== '') {
                      onEditTask(task.id, updated.trim())
                    }
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-ghost delete"
                  onClick={() => onDeleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export default TodoList