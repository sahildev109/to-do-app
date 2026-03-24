import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [taskText, setTaskText] = useState('')
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Plan my day', completed: false },
    { id: 2, text: 'Drink enough water', completed: true },
  ])

  const remainingTasks = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  )

  const handleAddTask = (event) => {
    event.preventDefault()
    const nextText = taskText.trim()

    if (!nextText) {
      return
    }

    setTasks((currentTasks) => [
      {
        id: Date.now(),
        text: nextText,
        completed: false,
      },
      ...currentTasks,
    ])
    setTaskText('')
  }

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
  }

  return (
    <main className="todo-page">
      <section className="todo-card">
        <nav className="todo-navbar" aria-label="Main navigation">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true"></span>
            <span>ColorTask</span>
          </div>
          <ul>
            <li>
              <a href="#" className="active">
                Tasks
              </a>
            </li>
            <li>
              <a href="#">Today</a>
            </li>
            <li>
              <a href="#">Done</a>
            </li>
          </ul>
        </nav>

        <header className="todo-header">
          <p className="todo-kicker">Simple • Colorful • Productive</p>
          <h1>My To-Do List</h1>
        </header>

        <form className="todo-form" onSubmit={handleAddTask}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            aria-label="Task name"
          />
          <button type="submit">Add</button>
        </form>

        <div className="todo-summary">
          <span>{remainingTasks} remaining</span>
          <button
            type="button"
            className="ghost-button"
            onClick={clearCompleted}
          >
            Clear completed
          </button>
        </div>

        <ul className="todo-list">
          {tasks.length === 0 ? (
            <li className="empty-state">No tasks yet. Add your first one ✨</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="todo-item">
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className={task.completed ? 'task-text done' : 'task-text'}>
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  )
}

export default App
