'use client'

import { useEffect, useState } from 'react'
import catalog from '../data/catalog.json'
import { github } from './projects'

const { stats, checkedAt, repositories } = catalog
const initialActivity = {
  leetcode: { value: stats.leetcode, checkedAt: stats.leetcodeCheckedAt || checkedAt },
  pullRequests: { value: stats.pullRequests, checkedAt },
  publicRepos: { value: repositories.length, checkedAt },
}
const rows = [
  ['leetcode', 'LeetCode problems solved', stats.leetcodeUrl],
  ['pullRequests', 'Public pull requests authored', stats.prUrl],
  ['publicRepos', 'Public GitHub repositories', github + '?tab=repositories'],
]

export default function Activity() {
  const [activity, setActivity] = useState(initialActivity)

  useEffect(() => {
    const controller = new AbortController()
    let busy = false
    async function refresh() {
      if (document.hidden || busy) return
      busy = true
      try {
        const response = await fetch('/api/activity', { cache: 'no-store', signal: controller.signal })
        if (!response.ok) throw new Error('Activity service unavailable')
        setActivity(await response.json())
      } catch {
        if (!controller.signal.aborted) {
          setActivity(previous => Object.fromEntries(Object.entries(previous).map(([key, metric]) => [key, { ...metric, live: false }])))
        }
      } finally {
        busy = false
      }
    }
    refresh()
    const interval = setInterval(refresh, 5 * 60 * 1000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      controller.abort()
      clearInterval(interval)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return (
    <section className="activity content-section">
      <p className="section-kicker"><i /> CODING ACTIVITY</p>
      <h2>By the numbers<span>.</span></h2>
      <div className="metrics">
        {rows.map(([key, label, href]) => {
          const metric = activity[key]
          return (
            <a key={key} href={href}>
              <strong>{metric.value}</strong><span>{label} ↗</span>
              <small>{metric.live ? 'Live data' : 'Last verified · ' + metric.checkedAt.slice(0, 10)}</small>
            </a>
          )
        })}
      </div>
    </section>
  )
}
