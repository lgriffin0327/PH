'use client'

import { useEffect, useState } from 'react'

interface ContentItem {
  id: string
  title: string
  type: string
  agent?: string
  createdAt: string
  preview?: string
  status: string
}

const TABS = ['All', 'Social', 'Blog', 'Ads', 'Outreach', 'Video', 'Design'] as const

export default function ApprovalQueue() {
  const [items, setItems] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>('All')
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const res = await fetch('/api/content/queue')
        if (res.status === 404) {
          setItems([])
          return
        }
        if (!res.ok) throw new Error('Failed to load queue')
        const data = await res.json()
        setItems(Array.isArray(data) ? data : data.items || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load approval queue.')
      } finally {
        setLoading(false)
      }
    }
    fetchQueue()
  }, [])

  const handleAction = async (id: string, action: 'approve' | 'revise' | 'skip') => {
    setActionLoading(id)
    try {
      const res = await fetch(`/api/content/queue/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id))
      }
    } catch {
      // silently fail — item stays in queue
    } finally {
      setActionLoading(null)
    }
  }

  const filtered = activeTab === 'All'
    ? items
    : items.filter((item) => item.type.toLowerCase() === activeTab.toLowerCase())

  const typeBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'social': return 'bg-[#378ADD]/20 text-[#378ADD]'
      case 'blog': return 'bg-[#1D9E75]/20 text-[#1D9E75]'
      case 'ads': return 'bg-[#EF9F27]/20 text-[#EF9F27]'
      case 'outreach': return 'bg-[#F5C97A]/20 text-[#F5C97A]'
      case 'video': return 'bg-[#E24B4A]/20 text-[#E24B4A]'
      case 'design': return 'bg-[#8a9bae]/20 text-[#8a9bae]'
      default: return 'bg-[#2a3a4a] text-[#8a9bae]'
    }
  }

  if (loading) {
    return (
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse">
        <div className="h-5 bg-[#2a3a4a] rounded w-1/4 mb-4" />
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-[#2a3a4a] rounded" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
      <h3 className="font-serif text-lg text-[#f0ede6] mb-3">Approval Queue</h3>

      {error && <p className="text-[#E24B4A] text-sm mb-3">{error}</p>}

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-[#F5C97A] text-[#0f1720]'
                : 'bg-[#2a3a4a] text-[#8a9bae] hover:text-[#f0ede6]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 && !error ? (
        <p className="text-[#8a9bae] text-sm">
          No content pending review. Your agents will start producing content tomorrow.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="bg-[#0f1720] border border-[#2a3a4a] rounded-lg p-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${typeBadgeColor(item.type)}`}>
                    {item.type}
                  </span>
                  <h4 className="text-[#f0ede6] text-sm font-semibold truncate">{item.title}</h4>
                </div>
                {item.preview && <p className="text-[#8a9bae] text-xs truncate">{item.preview}</p>}
                <p className="text-[#8a9bae] text-xs mt-1">
                  {item.agent && <span>{item.agent} &middot; </span>}
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => handleAction(item.id, 'approve')}
                  disabled={actionLoading === item.id}
                  className="bg-[#1D9E75] text-white px-3 py-1 rounded text-xs font-semibold hover:brightness-110 transition-all disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleAction(item.id, 'revise')}
                  disabled={actionLoading === item.id}
                  className="bg-[#EF9F27] text-[#0f1720] px-3 py-1 rounded text-xs font-semibold hover:brightness-110 transition-all disabled:opacity-50"
                >
                  Revise
                </button>
                <button
                  onClick={() => handleAction(item.id, 'skip')}
                  disabled={actionLoading === item.id}
                  className="bg-[#2a3a4a] text-[#8a9bae] px-3 py-1 rounded text-xs font-semibold hover:brightness-110 transition-all disabled:opacity-50"
                >
                  Skip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
