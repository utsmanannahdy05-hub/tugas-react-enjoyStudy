
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function TaskChart({ pendingTasks, completedTasks }) {
  const data = {
    labels: ['Pending', 'Completed'],
    datasets: [
      {
        label: 'Jumlah Tugas',
        data: [pendingTasks, completedTasks],
        backgroundColor: ['#f97316', '#16a34a'],
        borderRadius: 8,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Study Progress',
      },
    },
  }

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Bar data={data} options={options} />
    </div>
  )
}

export default TaskChart
