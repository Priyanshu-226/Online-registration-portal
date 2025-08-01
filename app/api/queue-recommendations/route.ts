import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { queueData } = await request.json()

    // Static recommendations based on queue analysis
    const recommendations = [
      "Day 3 and Day 4 have the lowest expected queues - ideal for quick registration",
      "Avoid Day 1 (10 AM - 2 PM) as it typically has the highest crowd",
      "Early morning (9-10 AM) or late afternoon (4-5 PM) generally have shorter wait times",
      "Ensure all documents are properly scanned and clearly readable before your visit",
      "Bring both original documents and photocopies to speed up the verification process",
    ]

    // Add dynamic recommendations based on current queue status
    const highQueueDays = queueData.filter((day) => day.queueLevel === "High")
    const lowQueueDays = queueData.filter((day) => day.queueLevel === "Low")

    if (highQueueDays.length > 0) {
      recommendations.unshift(`Avoid ${highQueueDays.map((d) => d.day).join(" and ")} - expect longer wait times`)
    }

    if (lowQueueDays.length > 0) {
      recommendations.unshift(`Best time to visit: ${lowQueueDays.map((d) => d.day).join(" or ")} for minimal waiting`)
    }

    return NextResponse.json({
      recommendations: recommendations.slice(0, 5), // Return top 5 recommendations
    })
  } catch (error) {
    console.error("Queue recommendations error:", error)
    return NextResponse.json({
      recommendations: [
        "Visit during Day 3 or Day 4 for shorter wait times",
        "Avoid peak hours (10 AM - 2 PM) on Day 1",
        "Bring all required documents in both original and photocopy",
        "Arrive early in the morning for faster processing",
        "Double-check all form details before submission",
      ],
    })
  }
}
