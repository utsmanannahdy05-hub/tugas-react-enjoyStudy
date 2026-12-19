
import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function Explore({ tasks }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchStatus =
      status === 'All' || task.status === status

    return matchSearch && matchStatus
  })

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold">
        Explore Tasks
      </h1>

      <p className="mb-6 text-slate-500">
        Find and explore all your study tasks.
      </p>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-4 py-3"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))
        ) : (
          <p className="rounded-lg bg-white p-6 text-slate-500">
            No tasks found.
          </p>
        )}
      </div>
    </main>
  )
}

export default Explore
