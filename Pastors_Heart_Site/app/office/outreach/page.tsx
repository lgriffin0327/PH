'use client'

import { useEffect, useState } from 'react'

interface Contact {
  id: string
  name: string
  type: string
  status?: string
  lastContact?: string
  notes?: string
}

const typeColors: Record<string, string> = {
  churches: 'bg-[#378ADD]/20 text-[#378ADD]',
  influencers: 'bg-[#F5C97A]/20 text-[#F5C97A]',
  podcasts: 'bg-[#1D9E75]/20 text-[#1D9E75]',
  'health sharing': 'bg-[#EF9F27]/20 text-[#EF9F27]',
}

export default function OutreachPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await fetch('/api/outreach/contacts')
        if (res.status === 404) { setContacts([]); return }
        if (!res.ok) throw new Error('Failed to load contacts')
        const data = await res.json()
        setContacts(Array.isArray(data) ? data : data.contacts || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load outreach data.')
      } finally {
        setLoading(false)
      }
    }
    fetchContacts()
  }, [])

  const grouped = contacts.reduce<Record<string, Contact[]>>((acc, contact) => {
    const key = contact.type || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(contact)
    return acc
  }, {})

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-2xl font-bold text-[#f0ede6] mb-1">Outreach Pipeline</h1>
      <p className="text-[#F5C97A] text-sm mb-6">Partnerships, podcasts, and community connections</p>

      {error && <p className="text-[#E24B4A] text-sm mb-4">{error}</p>}

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-5 animate-pulse h-20" />
          ))}
        </div>
      ) : contacts.length === 0 && !error ? (
        <div className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-8 text-center">
          <p className="text-[#8a9bae] text-sm">Tanya Lewis will populate this pipeline starting Monday.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([type, typeContacts]) => (
            <div key={type}>
              <h3 className="text-[#F5C97A] text-xs font-semibold mb-2 uppercase tracking-wider">{type}</h3>
              <div className="space-y-2">
                {typeContacts.map((contact) => (
                  <div key={contact.id} className="bg-[#1a2836] border border-[#2a3a4a] rounded-xl p-4 flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold shrink-0 ${typeColors[type.toLowerCase()] || 'bg-[#2a3a4a] text-[#8a9bae]'}`}>
                      {type}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#f0ede6] text-sm font-semibold">{contact.name}</h4>
                      {contact.notes && <p className="text-[#8a9bae] text-xs truncate">{contact.notes}</p>}
                    </div>
                    {contact.status && (
                      <span className="text-[#8a9bae] text-xs shrink-0">{contact.status}</span>
                    )}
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
