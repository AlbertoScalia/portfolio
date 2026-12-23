// @ts-check
import { useEffect, useRef } from 'react'
import { X } from '@phosphor-icons/react'

export function canDialog() {
  return (
    typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function'
  )
}
/** @typedef {{ id: string; title: string; open: boolean; onClose: () => void; onNavigate?: (direction: 1 | -1) => void; children: import('react').ReactNode }} DialogProps */

/** @param {DialogProps} props */
export default function Modal({ id, title, open, onClose, onNavigate, children }) {
  const element = useRef(/** @type {HTMLDialogElement | null} */ (null))
  const close = useRef(/** @type {HTMLButtonElement | null} */ (null))
  useEffect(() => {
    const dialog = element.current
    if (!open || !dialog || !canDialog()) return
    const origin = document.activeElement
    if (!dialog.open) dialog.showModal()
    close.current?.focus({ preventScroll: true })
    return () => {
      const restore = dialog.contains(document.activeElement)
      if (dialog.open) dialog.close()
      if (restore && origin instanceof HTMLElement && origin.isConnected)
        origin.focus({ preventScroll: true })
    }
  }, [open])
  /** @param {import('react').KeyboardEvent<HTMLDialogElement>} event */
  function onKeyDown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Tab') {
      const targets = /** @type {NodeListOf<HTMLElement>} */ (
        event.currentTarget.querySelectorAll('a[href],button:enabled,[tabindex="0"]')
      )
      const first = targets[0],
        last = targets[targets.length - 1]
      if (event.shiftKey && first === document.activeElement) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && last === document.activeElement) {
        event.preventDefault()
        first?.focus()
      }
    }
    if (!onNavigate || event.shiftKey) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      onNavigate(event.key === 'ArrowRight' ? 1 : -1)
    }
  }
  return (
    <dialog
      id={id}
      ref={element}
      onKeyDown={onKeyDown}
      aria-labelledby={open ? id + '-title' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {open && (
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2 id={id + '-title'} className="type-project">
              {title}
            </h2>
            <button
              ref={close}
              className="icon-button"
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
            >
              <X aria-hidden size={22} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}
