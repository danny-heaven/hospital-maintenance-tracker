"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Notification {
  id: string
  type: "info" | "warning" | "success" | "error"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

interface NotificationsPanelProps {
  notifications?: Notification[]
  onMarkAsRead?: (notificationId: string) => void
  onClearAll?: () => void
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "success",
    title: "Task Completed",
    message: "HVAC System Malfunction has been marked as completed",
    timestamp: "2 minutes ago",
    read: false,
  },
  {
    id: "2",
    type: "info",
    title: "New Assignment",
    message: "You have been assigned to Elevator Maintenance task",
    timestamp: "15 minutes ago",
    read: false,
  },
  {
    id: "3",
    type: "warning",
    title: "Urgent Request",
    message: "Critical priority request submitted in ICU department",
    timestamp: "1 hour ago",
    read: false,
  },
  {
    id: "4",
    type: "info",
    title: "Status Update",
    message: "Lighting Repair task status changed to In Progress",
    timestamp: "3 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "success",
    title: "Request Approved",
    message: "Your maintenance request has been approved",
    timestamp: "1 day ago",
    read: true,
  },
]

const typeColors = {
  info: "bg-blue-100 text-blue-800 border-blue-200",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
  success: "bg-green-100 text-green-800 border-green-200",
  error: "bg-red-100 text-red-800 border-red-200",
}

const typeIcons = {
  info: "ℹ️",
  warning: "⚠️",
  success: "✓",
  error: "✕",
}

export function NotificationsPanel({
  notifications = mockNotifications,
  onMarkAsRead,
  onClearAll,
}: NotificationsPanelProps) {
  const [allNotifications, setAllNotifications] = useState<Notification[]>(notifications)
  const [filter, setFilter] = useState<"all" | "unread">("all")

  useEffect(() => {
    setAllNotifications(notifications)
  }, [notifications])

  const filteredNotifications = filter === "unread" ? allNotifications.filter((n) => !n.read) : allNotifications

  const unreadCount = allNotifications.filter((n) => !n.read).length

  const handleMarkAsRead = (notificationId: string) => {
    const updated = allNotifications.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    setAllNotifications(updated)

    if (onMarkAsRead) {
      onMarkAsRead(notificationId)
    }
  }

  const handleClearAll = () => {
    setAllNotifications([])
    if (onClearAll) {
      onClearAll()
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>{unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}</CardDescription>
          </div>
          {allNotifications.length > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll}>
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>

      <div className="px-6 pb-3 flex gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
          className="flex-1"
        >
          All
        </Button>
        <Button
          variant={filter === "unread" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("unread")}
          className="flex-1"
        >
          Unread
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <CardContent className="space-y-2 pr-4">
          {filteredNotifications.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No notifications</p>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`border rounded-lg p-3 transition cursor-pointer ${typeColors[notification.type]} ${!notification.read ? "font-semibold" : "opacity-75"}`}
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="flex gap-2 items-start">
                  <span className="text-lg">{typeIcons[notification.type]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    <p className="text-xs mt-1">{notification.message}</p>
                    <p className="text-xs mt-2 opacity-70">{notification.timestamp}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </ScrollArea>
    </Card>
  )
}
