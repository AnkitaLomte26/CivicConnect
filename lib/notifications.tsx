'use client'

import { notifications as initialNotifications } from '@/mock-data/notifications'
import type { CivicNotification } from '@/lib/types'
import { createContext, useContext, useState, type ReactNode } from 'react'

interface NotificationsState {
  items: CivicNotification[]
  unreadCount: number
  markAllRead: () => void
  toggleRead: (id: string) => void
}

const NotificationsContext = createContext<NotificationsState | null>(null)

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initialNotifications)
  const unreadCount = items.filter((n) => !n.read).length

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  function toggleRead(id: string) {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    )
  }

  return (
    <NotificationsContext.Provider value={{ items, unreadCount, markAllRead, toggleRead }}>
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider')
  return ctx
}
