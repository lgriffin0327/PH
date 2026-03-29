'use client'

import { useState } from 'react'

interface DirectiveResponse {
  message: string
  tasks?: { id: string; title: string; status: string }[]
}

export default function DirectiveInput() {
  const [directive, setDirective] = useState('')
  const [priority, setPriority] = useState<'normal' | 'urgent' | 'low'>('normal')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<DirectiveResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!directive.trim()) return
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch('/api/executive/directive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ directive: directive.trim(), priority }),
      })

      if (!res.ok) throw new Error('Failed to send directive')
      const data = await res.json()
      setResponse(data)
      setDirective('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send directive. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
        <textarea
          value={directive}
          onChange={(e) => setDirective(e.target.value)}
          placeholder="Give Pernell a directive..."
          className="w-full bg-transparent text-[#f0ede6] placeholder-[#8a9bae] border-none outline-none resize-none font-sans text-sm min-h-[60px]"
          rows={2}
        />
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#2a3a4a]">
          <div className="flex items-center gap-4 text-xs text-[#8a9bae]">
            <span>Priority:</span>
            {(['urgent', 'normal', 'low'] as const).map((p) => (
              <label key={p} className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  checked={priority === p}
                  onChange={() => setPriority(p)}
                  className="accent-[#F5C97A]"
                />
                <span className={priority === p ? 'text-[#F5C97A]' : ''}>{p.charAt(0).toUpperCase() + p.slice(1)}</span>
              </label>
            ))}
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading || !directive.trim()}
            className="bg-[#F5C97A] text-[#0f1720] px-5 py-1.5 rounded-lg text-sm font-semibold disabled:opacity-50 hover:brightness-110 transition-all"
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-3 bg-[#1a2836] border border-[#E24B4A] rounded-xl p-4 text-[#E24B4A] text-sm">
          {error}
        </div>
      )}

      {response && (
        <div className="mt-3 bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#F5C97A] font-semibold text-sm">Pernell Griffin, VP</span>
          </div>
          <p className="text-[#f0ede6] text-sm">{response.message}</p>
          {response.tasks && response.tasks.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#2a3a4a]">
              <p className="text-[#8a9bae] text-xs mb-2">Tasks created:</p>
              <ul className="space-y-1">
                {response.tasks.map((task) => (
                  <li key={task.id} className="text-[#f0ede6] text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75]" />
                    {task.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
