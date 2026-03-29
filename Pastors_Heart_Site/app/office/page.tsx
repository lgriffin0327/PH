'use client'

import { useState, useEffect } from 'react'
import DirectiveInput from '../../components/executive/DirectiveInput'
import DailyBriefing from '../../components/executive/DailyBriefing'
import ActivityFeed from '../../components/executive/ActivityFeed'
import ApprovalQueue from '../../components/executive/ApprovalQueue'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function OfficePage() {
  const [greeting, setGreeting] = useState('Good evening')
  const [date, setDate] = useState('')

  useEffect(() => {
    setGreeting(getGreeting())
    setDate(getFormattedDate())
  }, [])

  return (
    <div className="max-w-6xl mx-auto">
      {/* Section 1: Greeting + Directive */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-6">
          <h1 className="font-serif text-2xl font-bold text-[#f0ede6]">
            {greeting}, <span className="text-[#F5C97A]">Lloyd</span>
          </h1>
          <p className="text-[#8a9bae] text-sm mt-1 md:mt-0">{date}</p>
        </div>

        <DirectiveInput />
      </div>

      {/* Section 2: Briefing + Activity Feed */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="md:col-span-3">
          <DailyBriefing />
        </div>
        <div className="md:col-span-2">
          <ActivityFeed />
        </div>
      </div>

      {/* Section 3: Approval Queue */}
      <div className="mb-8">
        <ApprovalQueue />
      </div>
    </div>
  )
}
