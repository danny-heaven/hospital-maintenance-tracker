"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  status: "pending" | "in-progress" | "completed"
  department: string
  assignedDate: string
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "HVAC System Malfunction",
    description: "Air conditioning not working in ICU Ward",
    priority: "critical",
    status: "in-progress",
    department: "ICU",
    assignedDate: "2024-01-15",
  },
  {
    id: "2",
    title: "Elevator Maintenance",
    description: "Elevator B needs routine maintenance",
    priority: "high",
    status: "pending",
    department: "Facilities",
    assignedDate: "2024-01-14",
  },
]

const statusColors = {
  pending: "bg-gray-100 text-gray-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
}

export function TechnicianDashboard() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [notes, setNotes] = useState("")

  const stats = {
    assigned: tasks.length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  }

  const handleStatusUpdate = (taskId: string, newStatus: Task["status"]) => {
    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)))
    if (selectedTask?.id === taskId) {
      setSelectedTask({ ...selectedTask, status: newStatus })
    }
  }

  const handleAddNote = () => {
    if (selectedTask && notes.trim()) {
      // In a real app, this would save to the database
      setNotes("")
      alert("Note added successfully!")
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{stats.assigned}</p>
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

      {/* Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle>My Assigned Tasks</CardTitle>
          <CardDescription>Tasks assigned to you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition"
                onClick={() => setSelectedTask(task)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold">{task.title}</h3>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={priorityColors[task.priority]}>
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </Badge>
                    <Badge className={statusColors[task.status]}>
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Task Details */}
      {selectedTask && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Task Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Title</Label>
                <p className="font-semibold">{selectedTask.title}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Priority</Label>
                <p className="font-semibold capitalize">{selectedTask.priority}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Department</Label>
                <p className="font-semibold">{selectedTask.department}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Status</Label>
                <Select
                  value={selectedTask.status}
                  onValueChange={(value) => handleStatusUpdate(selectedTask.id, value as Task["status"])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-muted-foreground">Description</Label>
              <p className="text-sm">{selectedTask.description}</p>
            </div>

            <div>
              <Label htmlFor="notes">Add Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add your notes about this task..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddNote} className="flex-1">
                Save Note
              </Button>
              <Button variant="outline" onClick={() => setSelectedTask(null)} className="flex-1">
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
