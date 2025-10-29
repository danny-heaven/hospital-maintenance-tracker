"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface MaintenanceRequest {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  status: "pending" | "assigned" | "in-progress" | "completed"
  department: string
  createdBy: string
  assignedTo?: string
  createdAt: string
}

const mockRequests: MaintenanceRequest[] = [
  {
    id: "1",
    title: "HVAC System Malfunction",
    description: "Air conditioning not working in ICU Ward",
    priority: "critical",
    status: "in-progress",
    department: "ICU",
    createdBy: "Jane Staff",
    assignedTo: "John Technician",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Elevator Maintenance",
    description: "Elevator B needs routine maintenance",
    priority: "high",
    status: "pending",
    department: "Facilities",
    createdBy: "Mike Staff",
    createdAt: "2024-01-14",
  },
  {
    id: "3",
    title: "Lighting Repair",
    description: "Fluorescent lights flickering in hallway 3",
    priority: "medium",
    status: "completed",
    department: "General",
    createdBy: "Sarah Staff",
    assignedTo: "John Technician",
    createdAt: "2024-01-13",
  },
]

const priorityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
}

const statusColors = {
  pending: "bg-gray-100 text-gray-800",
  assigned: "bg-blue-100 text-blue-800",
  "in-progress": "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
}

export function AdminDashboard() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockRequests)
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null)
  const [assignTechnician, setAssignTechnician] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredRequests = filterStatus === "all" ? requests : requests.filter((r) => r.status === filterStatus)

  const handleAssign = (requestId: string) => {
    if (!assignTechnician) return

    setRequests(
      requests.map((r) =>
        r.id === requestId ? { ...r, assignedTo: assignTechnician, status: "assigned" as const } : r,
      ),
    )
    setSelectedRequest(null)
    setAssignTechnician("")
  }

  const handleStatusChange = (requestId: string, newStatus: MaintenanceRequest["status"]) => {
    setRequests(requests.map((r) => (r.id === requestId ? { ...r, status: newStatus } : r)))
  }

  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    inProgress: requests.filter((r) => r.status === "in-progress").length,
    completed: requests.filter((r) => r.status === "completed").length,
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{stats.total}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter and List */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Maintenance Requests</CardTitle>
              <CardDescription>Manage all maintenance requests across the hospital</CardDescription>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition"
                onClick={() => setSelectedRequest(request)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{request.title}</h3>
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
                  <span>Assigned to: {request.assignedTo || "Unassigned"}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detail Panel */}
      {selectedRequest && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Request Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Title</Label>
                <p className="font-semibold">{selectedRequest.title}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Priority</Label>
                <p className="font-semibold capitalize">{selectedRequest.priority}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Department</Label>
                <p className="font-semibold">{selectedRequest.department}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Status</Label>
                <Select
                  value={selectedRequest.status}
                  onValueChange={(value) =>
                    handleStatusChange(selectedRequest.id, value as MaintenanceRequest["status"])
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-muted-foreground">Description</Label>
              <p className="text-sm">{selectedRequest.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Created By</Label>
                <p className="font-semibold">{selectedRequest.createdBy}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Created Date</Label>
                <p className="font-semibold">{selectedRequest.createdAt}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="technician">Assign Technician</Label>
              <div className="flex gap-2">
                <Select value={assignTechnician} onValueChange={setAssignTechnician}>
                  <SelectTrigger id="technician">
                    <SelectValue placeholder="Select technician" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="John Technician">John Technician</SelectItem>
                    <SelectItem value="Sarah Tech">Sarah Tech</SelectItem>
                    <SelectItem value="Mike Maintenance">Mike Maintenance</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={() => handleAssign(selectedRequest.id)}>Assign</Button>
              </div>
            </div>

            <Button variant="outline" className="w-full bg-transparent" onClick={() => setSelectedRequest(null)}>
              Close
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
