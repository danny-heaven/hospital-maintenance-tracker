import { type NextRequest, NextResponse } from "next/server"

// Mock database - in production, use a real database
const users: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, role } = await request.json()

    // Validation
    if (!email || !password || !name || !role) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Check if user exists
    if (users.some((u) => u.email === email)) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 })
    }

    // Create user
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      createdAt: new Date(),
    }

    users.push({ ...user, password })

    // Generate mock JWT token
    const token = Buffer.from(JSON.stringify({ userId: user.id, email, role })).toString("base64")

    return NextResponse.json({
      token,
      user: { id: user.id, email, name, role },
    })
  } catch (error) {
    return NextResponse.json({ message: "Registration failed" }, { status: 500 })
  }
}
