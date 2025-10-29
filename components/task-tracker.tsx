"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  status: "pending" | "assigned" | "in-progress" | "completed"
  department: string
  assignedTo?: string
  progress: number
  dueDate: string
  createdAt: string
}

interface TaskTrackerProps {
  tasks?: Task[]
  onTaskUpdate?: (taskId: string, updates: Partial<Task>) => void
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "HVAC System Malfunction",
    description: "Air conditioning not working in ICU Ward",
    priority: "critical",
    status: "in-progress",
    department: "ICU",
    assignedTo: "John Technician",
    progress: 65,
    dueDate: "2024-01-20",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Elevator Maintenance",
    description: "Elevator B needs routine maintenance",
    priority: "high",
    status: "pending",
    department: "Facilities",
    progress: 0,
    dueDate: "2024-01-25",
    createdAt: "2024-01-14",
  },
  {
    id: "3",
    title: "Lighting Repair",
    description: "Fluorescent lights flickering in hallway 3",
    priority: "medium",
    status: "assigned",
    department: "General",
    assignedTo: "Sarah Tech",
    progress: 30,
    dueDate: "2024-01-22",
    createdAt: "2024-01-13",
  },
  {
    id: "4",
    title: "Door Lock Replacement",
    description: "Main entrance door lock needs replacement",
    priority: "high",
    status: "completed",
    department: "Security",
    assignedTo: "Mike Maintenance",
    progress: 100,
    dueDate: "2024-01-18",
    createdAt: "2024-01-10",
  },
]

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

export function TaskTracker({ tasks = mockTasks, onTaskUpdate }: TaskTrackerProps) {
  const [allTasks, setAllTasks] = useState<Task[]>(tasks)
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  useEffect(() => {
    setAllTasks(tasks)
  }, [tasks])

  const filteredTasks = filterStatus === "all" ? allTasks : allTasks.filter((t) => t.status === filterStatus)

  const handleStatusChange = (taskId: string, newStatus: Task["status"]) => {
    const updatedTasks = allTasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    setAllTasks(updatedTasks)

    if (selectedTask?.id === taskId) {
      setSelectedTask({ ...selectedTask, status: newStatus })
    }

    if (onTaskUpdate) {
      onTaskUpdate(taskId, { status: newStatus })
    }
  }

  const handleProgressChange = (taskId: string, newProgress: number) => {
    const updatedTasks = allTasks.map((t) => (t.id === taskId ? { ...t, progress: newProgress } : t))
    setAllTasks(updatedTasks)

    if (selectedTask?.id === taskId) {
      setSelectedTask({ ...selectedTask, progress: newProgress })
    }

    if (onTaskUpdate) {
      onTaskUpdate(taskId, { progress: newProgress })
    }
  }

  const stats = {
    total: allTasks.length,
    pending: allTasks.filter((t) => t.status === "pending").length,
    assigned: allTasks.filter((t) => t.status === "assigned").length,
    inProgress: allTasks.filter((t) => t.status === "in-progress").length,
    completed: allTasks.filter((t) => t.status === "completed").length,
  }

  const getProgressColor = (progress: number) => {
    if (progress === 100) return "bg-green-500"
    if (progress >= 75) return "bg-blue-500"
    if (progress >= 50) return "bg-yellow-500"
    return "bg-orange-500"
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{stats.total}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-600">{stats.pending}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Assigned</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">{stats.assigned}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600">{stats.inProgress}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex justify-end">
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tasks</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="assigned">Assigned</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tasks List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`cursor-pointer transition hover:shadow-md ${selectedTask?.id === task.id ? "border-primary ring-1 ring-primary" : ""}`}
              onClick={() => setSelectedTask(task)}
            >
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{task.title}</h3>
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

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-muted-foreground">Progress</span>
                    <span className="text-xs font-semibold">{task.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${getProgressColor(task.progress)}`}
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Dept: {task.department}</span>
                  <span>Due: {task.dueDate}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Task Details Panel */}
        {selectedTask && (
          <Card className="border-primary/50 bg-primary/5 h-fit sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Task Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Title</p>
                <p className="font-semibold">{selectedTask.title}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Description</p>
                <p className="text-sm">{selectedTask.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Priority</p>
                  <Badge className={priorityColors[selectedTask.priority]}>
                    {selectedTask.priority.charAt(0).toUpperCase() + selectedTask.priority.slice(1)}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Department</p>
                  <p className="font-semibold text-sm">{selectedTask.department}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Status</p>
                <Select
                  value={selectedTask.status}
                  onValueChange={(value) => handleStatusChange(selectedTask.id, value as Task["status"])}
                >
                  <SelectTrigger className="text-sm">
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

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Progress: {selectedTask.progress}%</p>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedTask.progress}
                  onChange={(e) => handleProgressChange(selectedTask.id, Number.parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Assigned To</p>
                  <p className="font-semibold">{selectedTask.assignedTo || "Unassigned"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Due Date</p>
                  <p className="font-semibold">{selectedTask.dueDate}</p>
                </div>
              </div>

              <Button className="w-full" onClick={() => setSelectedTask(null)}>
                Close
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
