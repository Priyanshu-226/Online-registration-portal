import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { studentDetails, documents } = await request.json()

    // Generate registration ID
    const registrationId = `REG-2024-${Math.random().toString(36).substr(2, 6).toUpperCase()}`

    // Basic validation
    const requiredFields = ["name", "email", "phone", "rollNumber", "branch", "visitDate"]
    const missingFields = requiredFields.filter((field) => !studentDetails[field])

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          error: `Missing required fields: ${missingFields.join(", ")}`,
        },
        { status: 400 },
      )
    }

    // Check if minimum documents are uploaded
    if (documents.length < 4) {
      return NextResponse.json(
        {
          error: "At least 4 documents must be verified",
        },
        { status: 400 },
      )
    }

    // Simulate database storage
    const registrationData = {
      id: registrationId,
      studentDetails,
      documents,
      submittedAt: new Date().toISOString(),
      status: "submitted",
    }

    // In a real implementation, save to database
    console.log("Registration saved:", registrationData)

    return NextResponse.json({
      success: true,
      registrationId,
      message: "Registration submitted successfully",
    })
  } catch (error) {
    console.error("Registration submission error:", error)
    return NextResponse.json({ error: "Failed to submit registration" }, { status: 500 })
  }
}
