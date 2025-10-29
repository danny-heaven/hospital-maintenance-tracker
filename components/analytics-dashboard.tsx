"use client"

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

// Mock data for charts
const taskCompletionData = [
  { month: "Jan", completed: 45, pending: 12, inProgress: 8 },
  { month: "Feb", completed: 52, pending: 10, inProgress: 6 },
  { month: "Mar", completed: 48, pending: 15, inProgress: 9 },
  { month: "Apr", completed: 61, pending: 8, inProgress: 5 },
  { month: "May", completed: 55, pending: 11, inProgress: 7 },
  { month: "Jun", completed: 67, pending: 6, inProgress: 4 },
]

const technicianPerformanceData = [
  { name: "John Technician", completed: 45, avgTime: 2.5 },
  { name: "Sarah Tech", completed: 38, avgTime: 2.8 },
  { name: "Mike Maintenance", completed: 42, avgTime: 2.3 },
  { name: "Lisa Engineer", completed: 35, avgTime: 3.1 },
  { name: "David Tech", completed: 40, avgTime: 2.6 },
]

const priorityDistributionData = [
  { name: "Low", value: 15, color: "#3b82f6" },
  { name: "Medium", value: 35, color: "#eab308" },
  { name: "High", value: 35, color: "#f97316" },
  { name: "Critical", value: 15, color: "#ef4444" },
]

const departmentStatsData = [
  { department: "ICU", requests: 28, completed: 24, pending: 4 },
  { department: "ER", requests: 22, completed: 18, pending: 4 },
  { department: "Surgery", requests: 18, completed: 16, pending: 2 },
  { department: "Facilities", requests: 35, completed: 30, pending: 5 },
  { department: "General", requests: 42, completed: 38, pending: 4 },
]

const equipmentDowntimeData = [
  { equipment: "HVAC-001", downtime: 12, status: "Repaired" },
  { equipment: "ELEV-B", downtime: 8, status: "In Progress" },
  { equipment: "LIGHT-H3", downtime: 2, status: "Completed" },
  { equipment: "DOOR-MAIN", downtime: 0, status: "Completed" },
  { equipment: "PUMP-02", downtime: 5, status: "Pending" },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("6months")

  const stats = {
    totalRequests: 145,
    completionRate: 87,
    avgResolutionTime: 2.6,
    technicianUtilization: 92,
  }

  return (
    <div className="space-y-6">
      {/* Header with Time Range Filter */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Analytics & Reports</h2>
          <p className="text-muted-foreground">Hospital maintenance performance metrics</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1month">Last Month</SelectItem>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="1year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{stats.totalRequests}</p>
            <p className="text-xs text-muted-foreground mt-1">+12% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{stats.completionRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">+5% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Resolution Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{stats.avgResolutionTime} days</p>
            <p className="text-xs text-muted-foreground mt-1">-0.3 days improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tech Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">{stats.technicianUtilization}%</p>
            <p className="text-xs text-muted-foreground mt-1">Optimal efficiency</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Completion Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Task Completion Trend</CardTitle>
            <CardDescription>Monthly task completion, pending, and in-progress counts</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taskCompletionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#10b981" />
                <Bar dataKey="pending" fill="#f59e0b" />
                <Bar dataKey="inProgress" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Request Priority Distribution</CardTitle>
            <CardDescription>Breakdown of requests by priority level</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={priorityDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Technician Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Technician Performance</CardTitle>
            <CardDescription>Tasks completed and average resolution time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={technicianPerformanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={120} />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Department Statistics</CardTitle>
            <CardDescription>Requests by department and completion status</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentStatsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#10b981" />
                <Bar dataKey="pending" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Equipment Downtime */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Equipment Downtime Analysis</CardTitle>
            <CardDescription>Hours of downtime by equipment and current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {equipmentDowntimeData.map((item) => (
                <div key={item.equipment} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold">{item.equipment}</p>
                    <p className="text-sm text-muted-foreground">{item.downtime} hours downtime</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : item.status === "In Progress"
                            ? "bg-blue-100 text-blue-800"
                            : item.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Report */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
          <CardDescription>Key insights and recommendations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="font-semibold text-green-900 mb-2">Strengths</p>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• High completion rate of 87%</li>
                <li>• Excellent technician utilization at 92%</li>
                <li>• Average resolution time improved by 0.3 days</li>
              </ul>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="font-semibold text-yellow-900 mb-2">Areas for Improvement</p>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• 13% of requests still pending</li>
                <li>• Equipment downtime needs monitoring</li>
                <li>• Consider load balancing for technicians</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
