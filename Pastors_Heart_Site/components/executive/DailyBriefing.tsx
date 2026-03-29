'use client'

import { useEffect, useState } from 'react'

interface BriefingData {
  greeting?: string
  wins?: string[]
  agenda?: string[]
  goals?: string[]
  attention?: string[]
  departments?: { name: string; status: string; summary: string }[]
  date?: string
}

export default function DailyBriefing() {
  const [briefing, setBriefing] = useState<BriefingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBriefing = async () => {
      try {
        const res = await fetch('/api/executive/briefings/latest')
        if (res.status === 404) {
          setBriefing(null)
          return
        }
        if (!res.ok) throw new Error('Failed to load briefing')
        const data = await res.json()
        setBriefing(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load briefing.')
      } finally {
        setLoading(false)
      }
    }
    fetchBriefing()
  }, [])

  if (loading) {
    return (
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse">
        <div className="h-5 bg-[#2a3a4a] rounded w-1/3 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-[#2a3a4a] rounded w-full" />
          <div className="h-3 bg-[#2a3a4a] rounded w-2/3" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
        <h3 className="font-serif text-lg text-[#f0ede6] mb-2">Daily Briefing</h3>
        <p className="text-[#E24B4A] text-sm">{error}</p>
      </div>
    )
  }

  if (!briefing) {
    return (
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
        <h3 className="font-serif text-lg text-[#f0ede6] mb-2">Daily Briefing</h3>
        <p className="text-[#8a9bae] text-sm">
          Pernell&apos;s first briefing will arrive tomorrow at 6:30am ET.
        </p>
      </div>
    )
  }

  const sections = [
    { title: 'Greeting', content: briefing.greeting },
    { title: 'Wins', items: briefing.wins },
    { title: 'Today\'s Agenda', items: briefing.agenda },
    { title: 'Goal Progress', items: briefing.goals },
    { title: 'Needs Attention', items: briefing.attention },
  ]

  return (
    <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
      <h3 className="font-serif text-lg text-[#f0ede6] mb-1">Daily Briefing</h3>
      {briefing.date && <p className="text-[#8a9bae] text-xs mb-4">{briefing.date}</p>}

      <div className="space-y-4">
        {sections.map((section) => {
          if (section.content) {
            return (
              <div key={section.title}>
                <p className="text-[#F5C97A] text-xs font-semibold mb-1">{section.title}</p>
                <p className="text-[#f0ede6] text-sm">{section.content}</p>
              </div>
            )
          }
          if (section.items && section.items.length > 0) {
            return (
              <div key={section.title}>
                <p className="text-[#F5C97A] text-xs font-semibold mb-1">{section.title}</p>
                <ul className="space-y-1">
                  {section.items.map((item, i) => (
                    <li key={i} className="text-[#f0ede6] text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          }
          return null
        })}

        {briefing.departments && briefing.departments.length > 0 && (
          <div>
            <p className="text-[#F5C97A] text-xs font-semibold mb-2">Departments</p>
            <div className="space-y-2">
              {briefing.departments.map((dept) => (
                <div key={dept.name} className="flex items-start gap-2">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    dept.status === 'green' ? 'bg-[#1D9E75]' :
                    dept.status === 'amber' ? 'bg-[#EF9F27]' :
                    dept.status === 'red' ? 'bg-[#E24B4A]' : 'bg-[#378ADD]'
                  }`} />
                  <div>
                    <span className="text-[#f0ede6] text-sm font-semibold">{dept.name}</span>
                    <p className="text-[#8a9bae] text-xs">{dept.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
