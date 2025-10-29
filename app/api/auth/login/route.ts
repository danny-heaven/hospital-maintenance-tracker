import { type NextRequest, NextResponse } from "next/server"

// Mock database
const users = [
  {
    id: "1",
    email: "admin@hospital.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
  },
  {
    id: "2",
    email: "tech@hospital.com",
    password: "tech123",
    name: "John Technician",
    role: "technician",
  },
  {
    id: "3",
    email: "staff@hospital.com",
    password: "staff123",
    name: "Jane Staff",
    role: "staff",
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password required" }, { status: 400 })
    }

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
    }

    // Generate mock JWT token
    const token = Buffer.from(JSON.stringify({ userId: user.id, email, role: user.role })).toString("base64")

    return NextResponse.json({
      token,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    })
  } catch (error) {
    return NextResponse.json({ message: "Login failed" }, { status: 500 })
  }
}
