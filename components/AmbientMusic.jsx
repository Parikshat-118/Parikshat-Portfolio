'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const trackUrl = '/media/deep-space.mp3'
const volume = 0.12
const fadeIn = 2.4
const fadeOut = 1.1
// The MP3 includes a half second of wrapped audio at both ends for the encoder.
const loopStart = 0.5
const loopEnd = 96.5

function createPlayer() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  const context = new AudioContext()
  const gain = context.createGain()
  gain.gain.value = 0
  gain.connect(context.destination)
  return { context, gain, request: 0, abort: new AbortController() }
}

function rampVolume({ context, gain }, target, seconds) {
  const now = context.currentTime
  const level = gain.gain
  if (level.cancelAndHoldAtTime) {
    level.cancelAndHoldAtTime(now)
  } else {
    const current = level.value
    level.cancelScheduledValues(now)
    level.setValueAtTime(current, now)
  }
  level.linearRampToValueAtTime(target, now + seconds)
}

async function loadTrack({ context, abort }) {
  const response = await fetch(trackUrl, { signal: abort.signal })
  if (!response.ok) throw new Error('The soundtrack could not be loaded.')
  return context.decodeAudioData(await response.arrayBuffer())
}

export default function AmbientMusic() {
  const player = useRef(null)
  const button = useRef(null)
  const pendingAutoplay = useRef(true)
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)

  const startMusic = useCallback(async () => {
    let sound
    let request
    try {
      sound = player.current ??= createPlayer()
      request = ++sound.request
      setFailed(false)
      clearTimeout(sound.pauseTimer)

      // Call resume before awaiting the track so a click can unlock playback.
      const running = sound.context.resume()
      sound.track ??= loadTrack(sound).catch(error => {
        sound.track = null
        throw error
      })
      const [, buffer] = await Promise.all([running, sound.track])

      if (player.current !== sound || sound.request !== request) return
      if (!sound.source) {
        const source = sound.context.createBufferSource()
        source.buffer = buffer
        source.loop = true
        source.loopStart = loopStart
        source.loopEnd = loopEnd
        source.connect(sound.gain)
        source.start(0, loopStart)
        sound.source = source
      }
      rampVolume(sound, volume, fadeIn)
      pendingAutoplay.current = false
      setEnabled(true)
    } catch (error) {
      if (sound && (player.current !== sound || sound.request !== request)) return
      if (error.name === 'NotAllowedError' && pendingAutoplay.current) return
      pendingAutoplay.current = false
      sound?.context.suspend().catch(() => {})
      setEnabled(false)
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    function unlockMusic(event) {
      if (pendingAutoplay.current && event.isTrusted && !button.current?.contains(event.target)) {
        startMusic()
      }
    }

    document.addEventListener('click', unlockMusic, true)
    document.addEventListener('keydown', unlockMusic, true)
    startMusic()

    return () => {
      document.removeEventListener('click', unlockMusic, true)
      document.removeEventListener('keydown', unlockMusic, true)
      const sound = player.current
      if (!sound) return
      player.current = null
      clearTimeout(sound.pauseTimer)
      sound.abort.abort()
      sound.context.close().catch(() => {})
    }
  }, [startMusic])

  function toggleMusic() {
    if (!enabled) {
      startMusic()
      return
    }
    const sound = player.current
    sound.request++
    setEnabled(false)
    rampVolume(sound, 0, fadeOut)
    sound.pauseTimer = setTimeout(() => {
      sound.context.suspend().catch(() => {})
    }, fadeOut * 1000 + 80)
  }

  return <>
    <button ref={button} type="button" className={'audio-switch' + (enabled ? ' playing' : '')} aria-label="Background music"
      aria-pressed={enabled} onClick={toggleMusic}>
      <span className="waveform" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span>Music {enabled ? 'on' : 'off'}</span>
    </button>
    {failed && <span className="audio-status" role="status">Music unavailable. Press to retry.</span>}
  </>
}
