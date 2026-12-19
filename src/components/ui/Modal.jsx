import { useEffect, useRef } from 'react'
import { X } from '@phosphor-icons/react'
export default function Modal({ id, title, open, onClose, children, onNavigate }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!open) return
    const opener = document.activeElement
    node.showModal()
    node.querySelector('button').focus()
    return () => {
      node.close()
      if (
        opener?.isConnected &&
        (document.activeElement === document.body || document.activeElement === opener)
      )
        opener.focus({ preventScroll: true })
    }
  }, [open])
  function keys(event) {
    if (event.key === 'Tab') {
      const els = Array.from(ref.current.querySelectorAll('a[href],button:not(:disabled)')).filter(
        (el) => el.getClientRects().length,
      )
      const first = els[0],
        last = els.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    } else if (event.key === 'ArrowRight') onNavigate?.(1)
    else if (event.key === 'ArrowLeft') onNavigate?.(-1)
  }
  return (
    <dialog
      id={id}
      ref={ref}
      aria-labelledby={id + '-title'}
      onKeyDown={keys}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-head">
          <h2 className="type-meta" id={id + '-title'}>
            {title}
          </h2>
          <button className="icon-button" type="button" aria-label="Close" onClick={onClose}>
            <X aria-hidden size={24} />
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  )
}
