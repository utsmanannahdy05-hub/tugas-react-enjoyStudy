
import ApiTasks from './pages/ApiTasks'
import useLocalStorage from './hooks/useLocalStorage'
import { NavLink, Routes, Route } from 'react-router-dom'
import Manage from './pages/Manage'

import { initialTasks } from './data/initialTasks'
import TaskCard from './components/TaskCard'
import TaskChart from './components/TaskChart'
import Explore from './pages/explore'

function Dashboard({ tasks }) {
  const totalTasks = tasks.length

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-8">
        <p className="mb-2 text-sm text-slate-500">
          Your personal study planner
        </p>

        <h2 className="text-3xl font-bold">
          Welcome to enjoyStudy!
        </h2>

        <p className="mt-2 text-slate-500">
          Organize your tasks and make your study time more productive.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Tasks</p>
          <h3 className="mt-3 text-3xl font-bold">
            {totalTasks}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Pending Tasks</p>
          <h3 className="mt-3 text-3xl font-bold text-orange-500">
            {pendingTasks}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Completed Tasks</p>
          <h3 className="mt-3 text-3xl font-bold text-green-600">
            {completedTasks}
          </h3>
        </div>
      </section>

      <TaskChart
        pendingTasks={pendingTasks}
        completedTasks={completedTasks}
      />

      <section className="mt-10 rounded-xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">
          Recent Tasks
        </h3>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Keep track of your latest study activities.
        </p>

        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </section>
    </main>
  )
}

function App() {
  const [tasks, setTasks] = useLocalStorage(
    'studyflow_tasks',
    initialTasks
  )

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask])
  }

  function handleUpdateTask(updatedTask) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    )
  }

  function handleDeleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  const navClass = ({ isActive }) =>
    isActive
      ? 'flex shrink-0 items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700'
      : 'flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600'

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">
        <div className="mb-10 px-3 pt-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-blue-600">
            enjoyStudy<span className="text-slate-800">.</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Your personal study planner
          </p>
        </div>

        <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <nav className="flex flex-col gap-2 text-sm">
          <NavLink to="/" end className={navClass}>
            <span aria-hidden="true">▦</span> Dashboard
          </NavLink>
          <NavLink to="/manage" className={navClass}>
            <span aria-hidden="true">☑</span> Manage Tasks
          </NavLink>
          <NavLink to="/explore" className={navClass}>
            <span aria-hidden="true">⌕</span> Explore
          </NavLink>
          <NavLink to="/api" className={navClass}>
            <span aria-hidden="true">◎</span> API Tasks
          </NavLink>
          <NavLink to="/about" className={navClass}>
            <span aria-hidden="true">ⓘ</span> About
          </NavLink>
        </nav>

        <div className="mt-auto rounded-2xl bg-blue-600 p-4 text-white">
          <p className="font-semibold">Keep learning!</p>
          <p className="mt-2 text-xs leading-relaxed text-blue-100">
            Small progress every day leads to big results.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1">
        {/* Mobile Header */}
        <header className="border-b border-slate-200 bg-white px-5 py-4 md:hidden">
          <h1 className="text-xl font-extrabold text-blue-600">
            enjoyStudy<span className="text-slate-800">.</span>
          </h1>
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 text-sm">
            <NavLink to="/" end className={navClass}>Dashboard</NavLink>
            <NavLink to="/manage" className={navClass}>Manage</NavLink>
            <NavLink to="/explore" className={navClass}>Explore</NavLink>
            <NavLink to="/api" className={navClass}>API Tasks</NavLink>
            <NavLink to="/about" className={navClass}>About</NavLink>
          </nav>
        </header>

      {/* Routes */}
      <Routes>

        <Route
          path="/"
          element={<Dashboard tasks={tasks} />}
        />

        <Route
          path="/api"
          element={<ApiTasks />}
        />

        <Route
          path="/explore"
          element={<Explore tasks={tasks} />}
        />

        <Route
          path="/manage"
          element={
            <Manage
              tasks={tasks}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          }
        />

        {/* About Page */}
        <Route
          path="/about"
          element={
            <main className="mx-auto max-w-6xl px-6 py-12">

              {/* Hero */}
              <section className="rounded-2xl bg-blue-600 px-8 py-14 text-white shadow-sm">
                <p className="mb-3 text-sm font-medium text-blue-100">
                  ABOUT OUR APPLICATION
                </p>

                <h2 className="text-4xl font-bold">
                  About enjoyStudy
                </h2>

                <p className="mt-4 max-w-2xl leading-relaxed text-blue-100">
                  enjoyStudy is a simple and modern study planner
                  designed to help students organize tasks,
                  manage deadlines, and improve productivity.
                </p>
              </section>

              {/* Purpose and Goal */}
              <section className="mt-10 grid gap-6 md:grid-cols-2">

                <div className="rounded-xl border bg-white p-7 shadow-sm">
                  <h3 className="mb-3 text-xl font-bold">
                    Our Purpose
                  </h3>

                  <p className="leading-relaxed text-slate-600">
                    Our purpose is to make studying more organized
                    and manageable. enjoyStudy helps students keep
                    track of their responsibilities and complete
                    their tasks on time.
                  </p>
                </div>

                <div className="rounded-xl border bg-white p-7 shadow-sm">
                  <h3 className="mb-3 text-xl font-bold">
                    Our Goal
                  </h3>

                  <p className="leading-relaxed text-slate-600">
                    We aim to help students build better study
                    habits, stay focused, and become more
                    productive every day.
                  </p>
                </div>

              </section>

              {/* Features */}
              <section className="mt-12">
                <h3 className="text-2xl font-bold">
                  Main Features
                </h3>

                <p className="mt-2 text-slate-500">
                  Everything you need to organize your study activities.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {[
                    ['📊', 'Dashboard', 'View your study progress and task statistics.'],
                    ['📝', 'Manage Tasks', 'Add, edit, and delete your study tasks easily.'],
                    ['🔍', 'Explore Tasks', 'Search and filter your study activities.'],
                    ['🌐', 'API Tasks', 'Explore tasks using external API data.'],
                    ['💾', 'Local Storage', 'Keep your tasks saved in your browser.'],
                    ['📈', 'Study Progress', 'Monitor pending and completed tasks.']
                  ].map(([icon, title, description]) => (
                    <div
                      key={title}
                      className="rounded-xl border bg-white p-6 shadow-sm"
                    >
                      <div className="mb-3 text-3xl">
                        {icon}
                      </div>

                      <h4 className="font-bold">
                        {title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        {description}
                      </p>
                    </div>
                  ))}

                </div>
              </section>

              {/* Technologies */}
              <section className="mt-12 rounded-xl border bg-white p-7 shadow-sm">
                <h3 className="text-2xl font-bold">
                  Technologies Used
                </h3>

                <div className="mt-5 flex flex-wrap gap-3">
                  {[
                    'React',
                    'JavaScript',
                    'Tailwind CSS',
                    'React Router',
                    'Chart.js',
                    'Local Storage'
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* Footer */}
              <footer className="mt-12 border-t py-6 text-center">
                <h3 className="text-xl font-bold text-blue-600">
                  enjoyStudy by utsman annahdy</h3>

                <p className="mt-2 text-sm text-slate-500">
                  Organize Your Tasks, Improve Your Future , and never give up
                </p>

                <p className="mt-4 text-xs text-slate-400">
                  © 2026 enjoyStudy by UTSMAN ANNAHDY. All rights reserved.
                </p>
              </footer>

            </main>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <main className="p-10 text-center">
              <h2 className="text-3xl font-bold">
                404 - Page Not Found
              </h2>
            </main>
          }
        />

      </Routes>
      </div>
    </div>
  )
}

export default App
