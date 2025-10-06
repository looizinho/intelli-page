'use client'
import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children?: React.ReactNode
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const closeOnEsc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', closeOnEsc)
    return () => document.removeEventListener('keydown', closeOnEsc)
  }, [onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* fundo escurecido */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* conteúdo */}
      {/* <div className="relative bg-gray-900 rounded-2xl shadow-2xl w-[90%] max-w-lg p-6 text-gray-100 animate-fadeIn"> */}
      <div className="relative w-[92%] max-w-lg rounded-2xl bg-gray-900 p-6 text-gray-100 shadow-2xl animate-fadeIn">
        {title && <h2 className="text-2xl font-semibold mb-4">{title}</h2>}
        <div className="mb-6">{children}</div>
        <button
          onClick={onClose}
          className="w-full mt-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 transition"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}