
import { useState } from 'react'

function Manage({ tasks, onAddTask, onUpdateTask, onDeleteTask }) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [editingId, setEditingId] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !subject.trim() || !dueDate) {
      alert('Please complete all fields.')
      return
    }

    const taskData = {
      title,
      subject,
      dueDate,
      priority,
      status: 'Pending',
    }

    if (editingId) {
      const oldTask = tasks.find((task) => task.id === editingId)

      onUpdateTask({
        ...oldTask,
        ...taskData,
        status: oldTask.status,
      })
      setEditingId(null)
    } else {
      onAddTask({
        id: Date.now(),
        ...taskData,
      })
    }

    setTitle('')
    setSubject('')
    setDueDate('')
    setPriority('Medium')
  }

  function handleEdit(task) {
    setEditingId(task.id)
    setTitle(task.title)
    setSubject(task.subject)
    setDueDate(task.dueDate)
    setPriority(task.priority)
  }

  function cancelEdit() {
    setEditingId(null)
    setTitle('')
    setSubject('')
    setDueDate('')
    setPriority('Medium')
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold">Manage Tasks</h1>
      <p className="mb-8 text-slate-500">
        Add, edit, and organize your study tasks.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mb-10 space-y-4 rounded-xl border bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? 'Edit Task' : 'Add New Task'}
        </h2>

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full rounded-lg border p-3"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          className="w-full rounded-lg border p-3"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          className="w-full rounded-lg border p-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white"
          >
            {editingId ? 'Save Changes' : 'Add Task'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-lg border px-5 py-3"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Your Tasks</h2>

        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col justify-between gap-4 rounded-xl border bg-white p-5 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-semibold">{task.title}</h3>
              <p className="text-sm text-slate-500">{task.subject}</p>
              <p className="text-sm text-slate-500">
                Deadline: {task.dueDate} · Priority: {task.priority}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(task)}
                className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                className="rounded-lg bg-red-100 px-4 py-2 text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Manage
