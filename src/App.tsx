
import { useState } from 'react'
import './App.css'

interface Task {
  id: number
  name: string
  completed: boolean
}

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState<Task[]>([])

  function addTask() {
    if (task.trim() === "") return

    setTasks([...tasks, {
      id: Date.now(),
      name: task,
      completed: false
    }])

    setTask("")
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  function completeTask(id: number) {
    setTasks(tasks.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed }
        : t
    ))
  }

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {tasks.map((t) => (
        <div className="task" key={t.id}>

          <span className={t.completed ? "done" : ""}>
            {t.name}
          </span>

          <div>
            <button onClick={() => completeTask(t.id)}>
              {t.completed ? "Undo" : "Completed"}
            </button>

            <button onClick={() => deleteTask(t.id)}>
              Delete
            </button>
          </div>

        </div>
      ))}
    </div>
  )
}

export default App
