import { useEffect } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  wide?: boolean
}

export function Modal({ isOpen, onClose, children, wide = false }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        data-testid="modal-backdrop"
        className="absolute inset-0 bg-espresso/40"
        onClick={onClose}
      />
      <div className={`relative z-10 bg-cream w-full mx-4 max-h-[90vh] overflow-y-auto ${wide ? 'max-w-6xl' : 'max-w-2xl'}`}>
        {children}
      </div>
    </div>,
    document.body
  )
}
