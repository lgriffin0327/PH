'use client'

import { useEffect, useState } from 'react'

interface Goal {
  id: string
  title: string
  progress: number
  target?: string
  status?: string
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await fetch('/api/executive/goals')
        if (res.status === 404) { setGoals([]); return }
        if (!res.ok) throw new Error('Failed to load goals')
        const data = await res.json()
        setGoals(Array.isArray(data) ? data : data.goals || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load goals.')
      } finally {
        setLoading(false)
      }
    }
    fetchGoals()
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-1">Monthly Goals</h1>
      <p className="text-[#F5C97A] text-sm mb-6">Track progress toward Pastor&apos;s Heart objectives</p>

      {error && <p className="text-[#E24B4A] text-sm mb-4">{error}</p>}

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse h-20" />
          ))}
        </div>
      ) : goals.length === 0 && !error ? (
        <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-8 text-center">
          <p className="text-[#8a9bae] text-sm">Goals will be seeded when Pernell runs his first briefing.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => (
            <div key={goal.id} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#f0ede6] text-sm font-semibold">{goal.title}</h3>
                <span className="text-[#F5C97A] text-sm font-semibold">{goal.progress}%</span>
              </div>
              <div className="w-full bg-[#2a3a4a] rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all bg-[#F5C97A]"
                  style={{ width: `${Math.min(100, goal.progress)}%` }}
                />
              </div>
              {goal.target && <p className="text-[#8a9bae] text-xs mt-2">Target: {goal.target}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
