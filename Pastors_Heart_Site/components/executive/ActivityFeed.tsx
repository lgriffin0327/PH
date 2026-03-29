'use client'

import { useEffect, useState, useCallback } from 'react'

interface Activity {
  id: string
  agent: string
  action: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
  reviewUrl?: string
}

export default function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchActivities = useCallback(async () => {
    try {
      const res = await fetch('/api/agents/activity')
      if (res.status === 404) {
        setActivities([])
        return
      }
      if (!res.ok) throw new Error('Failed to load activity')
      const data = await res.json()
      setActivities(Array.isArray(data) ? data.slice(0, 20) : data.activities?.slice(0, 20) || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load activity feed.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchActivities()
    const interval = setInterval(fetchActivities, 60000)
    return () => clearInterval(interval)
  }, [fetchActivities])

  const statusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-[#1D9E75]'
      case 'warning': return 'bg-[#EF9F27]'
      case 'error': return 'bg-[#E24B4A]'
      default: return 'bg-[#378ADD]'
    }
  }

  const formatTime = (ts: string) => {
    try {
      const d = new Date(ts)
      return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    } catch {
      return ts
    }
  }

  if (loading) {
    return (
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse">
        <div className="h-5 bg-[#2a3a4a] rounded w-1/2 mb-4" />
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3 bg-[#2a3a4a] rounded w-full" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-serif text-lg text-[#f0ede6]">Activity Feed</h3>
        <span className="w-2 h-2 rounded-full bg-[#1D9E75] animate-pulse" title="Live — refreshes every 60s" />
      </div>

      {error && <p className="text-[#E24B4A] text-sm mb-2">{error}</p>}

      {activities.length === 0 && !error ? (
        <p className="text-[#8a9bae] text-sm">
          Your agents haven&apos;t run yet. First activity will appear tomorrow morning.
        </p>
      ) : (
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 group">
              <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${statusColor(activity.status)}`} />
              <div className="flex-1 min-w-0">
                <p className="text-[#f0ede6] text-sm">
                  <span className="font-semibold">{activity.agent}</span>{' '}
                  <span className="text-[#8a9bae]">{activity.action}</span>
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[#8a9bae] text-xs">{formatTime(activity.timestamp)}</span>
                  {activity.reviewUrl && (
                    <a href={activity.reviewUrl} className="text-[#F5C97A] text-xs hover:underline">[Review]</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
