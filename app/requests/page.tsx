"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MaintenanceRequestForm, type MaintenanceRequestData } from "@/components/maintenance-request-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "technician" | "staff"
}

interface SubmittedRequest extends MaintenanceRequestData {
  id: string
  status: "pending" | "assigned" | "in-progress" | "completed"
  createdAt: string
  createdBy: string
}

const statusColors = {
  pending: "bg-gray-100 text-gray-800",
  assigned: "bg-blue-100 text-blue-800",
  "in-progress": "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
}

export default function RequestsPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [requests, setRequests] = useState<SubmittedRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const token = localStorage.getItem("token")

    if (!userData || !token) {
      router.push("/")
      return
    }

    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  const handleFormSubmit = (data: MaintenanceRequestData) => {
    const newRequest: SubmittedRequest = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
      createdBy: user?.name || "Unknown",
    }

    setRequests([newRequest, ...requests])
    setShowForm(false)
    setSuccessMessage("Request submitted successfully!")

    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Maintenance Requests</h1>
            <p className="text-primary-foreground/80">Submit and track maintenance requests</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {successMessage && <div className="p-4 bg-green-100 text-green-800 rounded-lg">{successMessage}</div>}

        {!showForm && (
          <Button onClick={() => setShowForm(true)} className="w-full">
            Create New Request
          </Button>
        )}

        {showForm && <MaintenanceRequestForm onSubmit={handleFormSubmit} onCancel={() => setShowForm(false)} />}

        {/* Requests List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Requests</CardTitle>
            <CardDescription>View all your submitted maintenance requests</CardDescription>
          </CardHeader>
          <CardContent>
            {requests.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No requests submitted yet</p>
            ) : (
              <div className="space-y-3">
                {requests.map((request) => (
                  <div key={request.id} className="border rounded-lg p-4 hover:bg-muted/50 transition">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold">{request.title}</h3>
                        <p className="text-sm text-muted-foreground">{request.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={priorityColors[request.priority]}>
                          {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                        </Badge>
                        <Badge className={statusColors[request.status]}>
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Department: {request.department}</span>
                      <span>Submitted: {request.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
