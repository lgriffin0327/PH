'use client'

import { useEffect, useState } from 'react'

interface Task {
  id: string
  title: string
  supervisor?: string
  status: string
  priority?: string
  createdAt?: string
}

const statusColors: Record<string, string> = {
  pending: 'bg-[#EF9F27]/20 text-[#EF9F27]',
  'in-progress': 'bg-[#378ADD]/20 text-[#378ADD]',
  completed: 'bg-[#1D9E75]/20 text-[#1D9E75]',
  blocked: 'bg-[#E24B4A]/20 text-[#E24B4A]',
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch('/api/executive/tasks')
        if (res.status === 404) { setTasks([]); return }
        if (!res.ok) throw new Error('Failed to load tasks')
        const data = await res.json()
        setTasks(Array.isArray(data) ? data : data.tasks || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load tasks.')
      } finally {
        setLoading(false)
      }
    }
    fetchTasks()
  }, [])

  const grouped = tasks.reduce<Record<string, Task[]>>((acc, task) => {
    const key = task.supervisor || 'Unassigned'
    if (!acc[key]) acc[key] = []
    acc[key].push(task)
    return acc
  }, {})

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-1">Task Board</h1>
      <p className="text-[#F5C97A] text-sm mb-6">Tasks assigned by Pernell to department supervisors</p>

      {error && <p className="text-[#E24B4A] text-sm mb-4">{error}</p>}

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse h-24" />
          ))}
        </div>
      ) : tasks.length === 0 && !error ? (
        <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-8 text-center">
          <p className="text-[#8a9bae] text-sm">Give Pernell a directive from The Office home page to see tasks here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([supervisor, supervisorTasks]) => (
            <div key={supervisor}>
              <h3 className="text-[#F5C97A] text-xs font-semibold mb-2 uppercase tracking-wider">{supervisor}</h3>
              <div className="space-y-2">
                {supervisorTasks.map((task) => (
                  <div key={task.id} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <h4 className="text-[#f0ede6] text-sm font-semibold">{task.title}</h4>
                      {task.createdAt && (
                        <p className="text-[#8a9bae] text-xs mt-1">{new Date(task.createdAt).toLocaleDateString()}</p>
                      )}
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${statusColors[task.status] || 'bg-[#2a3a4a] text-[#8a9bae]'}`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
