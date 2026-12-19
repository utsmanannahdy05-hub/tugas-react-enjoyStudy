
import { useState, useEffect } from 'react'

function ApiTasks() {
  const [apiTasks, setApiTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=5'
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil data dari API')
        }

        const data = await response.json()
        setApiTasks(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-800">
        API Tasks
      </h1>

      <p className="mt-2 mb-8 text-slate-500">
        Contoh aktivitas belajar dari API publik.
      </p>

      {loading && (
        <p className="rounded-lg bg-blue-50 p-4 text-blue-600">
          Loading data...
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          {apiTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="font-semibold text-slate-800">
                {task.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                User ID: {task.userId}
              </p>

              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${
                  task.completed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default ApiTasks
