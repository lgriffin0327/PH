'use client'

import { useEffect, useState } from 'react'

interface Agent {
  id: string
  name: string
  role: string
  department: string
  status: 'active' | 'idle' | 'error'
  lastAction?: string
  lastRunAt?: string
}

const deptColors: Record<string, string> = {
  marketing: 'bg-[#378ADD]/20 text-[#378ADD]',
  operations: 'bg-[#1D9E75]/20 text-[#1D9E75]',
  outreach: 'bg-[#F5C97A]/20 text-[#F5C97A]',
  content: 'bg-[#EF9F27]/20 text-[#EF9F27]',
  executive: 'bg-[#E24B4A]/20 text-[#E24B4A]',
}

const statusBadge: Record<string, string> = {
  active: 'bg-[#1D9E75] text-white',
  idle: 'bg-[#2a3a4a] text-[#8a9bae]',
  error: 'bg-[#E24B4A] text-white',
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await fetch('/api/admin/agents')
        if (res.status === 404) { setAgents([]); return }
        if (!res.ok) throw new Error('Failed to load agents')
        const data = await res.json()
        setAgents(Array.isArray(data) ? data : data.agents || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load agents.')
      } finally {
        setLoading(false)
      }
    }
    fetchAgents()
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-2">Agent Command Center</h1>
        <p className="text-[#8a9bae] text-sm mb-6">Loading agents...</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse h-32" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-1">Agent Command Center</h1>
      <p className="text-[#F5C97A] text-sm mb-6">Manage and monitor all Pastor&apos;s Heart agents</p>

      {error && <p className="text-[#E24B4A] text-sm mb-4">{error}</p>}

      {agents.length === 0 && !error ? (
        <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-8 text-center">
          <p className="text-[#8a9bae] text-sm">Agent data will appear here once agents are running.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 hover:brightness-105 transition-all">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#f0ede6] text-sm font-semibold">{agent.name}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${statusBadge[agent.status] || statusBadge.idle}`}>
                  {agent.status}
                </span>
              </div>
              <p className="text-[#8a9bae] text-xs mb-2">{agent.role}</p>
              <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${deptColors[agent.department.toLowerCase()] || 'bg-[#2a3a4a] text-[#8a9bae]'}`}>
                {agent.department}
              </span>
              {agent.lastAction && <p className="text-[#8a9bae] text-xs mt-3">{agent.lastAction}</p>}
              {agent.lastRunAt && (
                <p className="text-[#8a9bae] text-xs mt-1">
                  Last run: {new Date(agent.lastRunAt).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
