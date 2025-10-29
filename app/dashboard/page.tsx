"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AdminDashboard } from "@/components/admin-dashboard"
import { TechnicianDashboard } from "@/components/technician-dashboard"
import { StaffDashboard } from "@/components/staff-dashboard"

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "technician" | "staff"
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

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
            <h1 className="text-3xl font-bold">HSMTS Dashboard</h1>
            <p className="text-primary-foreground/80">Welcome, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm bg-primary-foreground/20 px-3 py-1 rounded-full capitalize">{user.role}</span>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {user.role === "admin" && <AdminDashboard />}
        {user.role === "technician" && <TechnicianDashboard />}
        {user.role === "staff" && <StaffDashboard />}
      </main>
    </div>
  )
}
