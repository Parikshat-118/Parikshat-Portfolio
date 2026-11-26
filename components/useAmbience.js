'use client'

import { useEffect, useRef, useState } from 'react'

export default function useAmbience() {
  const audio = useRef(null)
  const [enabled, setEnabled] = useState(false)

  async function toggle() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    if (!audio.current) {
      const context = new Audio()
      const master = context.createGain()
      master.gain.value = 0.045
      master.connect(context.destination)
      for (const frequency of [55, 82.41]) {
        const osc = context.createOscillator()
        osc.type = 'sine'
        osc.frequency.value = frequency
        osc.connect(master)
        osc.start()
      }
      audio.current = { context, master }
    }
    const { context } = audio.current
    if (enabled) await context.suspend()
    else await context.resume()
    setEnabled(!enabled)
  }

  function ping(frequency = 480) {
    if (!enabled || !audio.current) return
    const { context, master } = audio.current
    const tone = context.createOscillator()
    const gain = context.createGain()
    const now = context.currentTime
    tone.frequency.setValueAtTime(frequency, now)
    gain.gain.setValueAtTime(0.8, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
    tone.connect(gain).connect(master)
    tone.start(now)
    tone.stop(now + 0.25)
    tone.onended = () => { tone.disconnect(); gain.disconnect() }
  }
  useEffect(() => {
    const pause = () => {
      if (document.hidden) audio.current?.context.suspend()
      else if (enabled) audio.current?.context.resume()
    }
    document.addEventListener('visibilitychange', pause)
    return () => document.removeEventListener('visibilitychange', pause)
  }, [enabled])
  useEffect(() => () => { audio.current?.context.close() }, [])
  return { enabled, toggle, ping }
}
