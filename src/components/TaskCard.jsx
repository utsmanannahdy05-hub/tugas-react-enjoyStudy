
function TaskCard({ task }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div>
        <h3 className="font-semibold text-slate-800">
          {task.title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {task.subject}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Deadline: {task.deadline}
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Priority: {task.priority}
        </p>
      </div>

      <span
        className={`rounded-full px-4 py-2 text-sm font-medium ${
          task.status === 'Completed'
            ? 'bg-green-100 text-green-700'
            : 'bg-orange-100 text-orange-700'
        }`}
      >
        {task.status}
      </span>

    </div>
  )
}

export default TaskCard
