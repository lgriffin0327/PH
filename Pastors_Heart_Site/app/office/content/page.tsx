'use client'

import { useEffect, useState } from 'react'

interface ContentItem {
  id: string
  title: string
  type: string
  scheduledDate?: string
  status?: string
  agent?: string
}

const typeBadge: Record<string, string> = {
  blog: 'bg-[#1D9E75]/20 text-[#1D9E75]',
  social: 'bg-[#378ADD]/20 text-[#378ADD]',
  ad: 'bg-[#EF9F27]/20 text-[#EF9F27]',
  video: 'bg-[#E24B4A]/20 text-[#E24B4A]',
  design: 'bg-[#8a9bae]/20 text-[#8a9bae]',
  email: 'bg-[#F5C97A]/20 text-[#F5C97A]',
}

export default function ContentPage() {
  const [items, setItems] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchContent = async () => {
      try {
        let res = await fetch('/api/content/calendar')
        if (res.status === 404) {
          res = await fetch('/api/content/drafts')
        }
        if (res.status === 404) { setItems([]); return }
        if (!res.ok) throw new Error('Failed to load content')
        const data = await res.json()
        setItems(Array.isArray(data) ? data : data.items || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load content.')
      } finally {
        setLoading(false)
      }
    }
    fetchContent()
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-1">Content Calendar</h1>
      <p className="text-[#F5C97A] text-sm mb-6">Scheduled and drafted content across all channels</p>

      {error && <p className="text-[#E24B4A] text-sm mb-4">{error}</p>}

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse h-16" />
          ))}
        </div>
      ) : items.length === 0 && !error ? (
        <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-8 text-center">
          <p className="text-[#8a9bae] text-sm">Content will appear here once marketing agents start running.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-4 flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded text-xs font-semibold shrink-0 ${typeBadge[item.type.toLowerCase()] || 'bg-[#2a3a4a] text-[#8a9bae]'}`}>
                {item.type}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="text-[#f0ede6] text-sm font-semibold truncate">{item.title}</h4>
                {item.agent && <p className="text-[#8a9bae] text-xs">{item.agent}</p>}
              </div>
              {item.scheduledDate && (
                <span className="text-[#8a9bae] text-xs shrink-0">{new Date(item.scheduledDate).toLocaleDateString()}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
