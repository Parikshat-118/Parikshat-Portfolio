'use client'

import { useEffect, useRef } from 'react'
import { Icon } from './Icons'

export default function Dialog({ titleId, onClose, className = '', children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = overflow
      if (previous?.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])

  return <dialog className={'dialog ' + className} ref={dialog} aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose()
    }}>
    <button className="square dismiss" aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button>
    {children}
  </dialog>
}
