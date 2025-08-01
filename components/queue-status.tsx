// New code for queue-status.tsx
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface QueueStatusProps {
  onBack: () => void
}

interface DayStatus {
  day: string
  date: string
  registered: number
  capacity: number
  queueLevel: "Low" | "Medium" | "High"
  avgWaitTime: string
  peakHours: string
}

// A custom hook to fetch and parse registrations from local storage
const useRegistrations = () => {
  const [registrations, setRegistrations] = useState<any[]>([]);

  useMemo(() => {
    if (typeof window !== "undefined") {
      const storedRegistrations = localStorage.getItem("registrations");
      if (storedRegistrations) {
        setRegistrations(JSON.parse(storedRegistrations));
      }
    }
  }, []);

  return registrations;
};

export default function QueueStatus({ onBack }: QueueStatusProps) {
  const allRegistrations = useRegistrations();

  const queueCapacities = [
    { day: "Day 1", date: "2024-08-20", capacity: 200, avgWaitTime: "2-3 hours", peakHours: "10 AM - 2 PM" },
    { day: "Day 2", date: "2024-08-21", capacity: 200, avgWaitTime: "1-2 hours", peakHours: "11 AM - 1 PM" },
    { day: "Day 3", date: "2024-08-22", capacity: 200, avgWaitTime: "30-60 minutes", peakHours: "12 PM - 2 PM" },
    { day: "Day 4", date: "2024-08-23", capacity: 200, avgWaitTime: "30-45 minutes", peakHours: "10 AM - 12 PM" },
  ];

  const queueData = useMemo(() => {
    return queueCapacities.map(dayInfo => {
      const registeredCount = allRegistrations.filter(reg => 
        reg.studentDetails.visitDate && reg.studentDetails.visitDate.startsWith(dayInfo.date)
      ).length;

      const percentage = (registeredCount / dayInfo.capacity) * 100;
      let queueLevel: DayStatus['queueLevel'];

      if (percentage >= 80) {
        queueLevel = "High";
      } else if (percentage >= 60) {
        queueLevel = "Medium";
      } else {
        queueLevel = "Low";
      }

      return {
        ...dayInfo,
        registered: registeredCount,
        queueLevel,
      };
    });
  }, [allRegistrations, queueCapacities]);

  const getQueueColor = (level: string) => {
    switch (level) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-red-500"
    if (percentage >= 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">Queue Status</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Registration Queue Information</CardTitle>
              <CardDescription>Current status of registration queues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {queueData.map((dayStatus, index) => {
                  const percentage = (dayStatus.registered / dayStatus.capacity) * 100;
                  return (
                    <Card key={index} className="p-4">
                      <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
                        <CardTitle className="text-xl font-bold">{dayStatus.day} ({dayStatus.date})</CardTitle>
                        <Badge variant={getQueueColor(dayStatus.queueLevel)}>{dayStatus.queueLevel}</Badge>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-gray-600">Registered: <span className="font-semibold text-lg text-gray-800">{dayStatus.registered}</span> / {dayStatus.capacity}</p>
                          <p className="text-gray-500 text-sm">{percentage.toFixed(0)}% full</p>
                        </div>
                        <Progress value={percentage} className="h-3 rounded-full" indicatorClassName={getProgressColor(percentage)} />
                        <div className="mt-4 text-sm text-gray-500 space-y-1">
                          <p>Average wait time: <span className="font-medium text-gray-700">{dayStatus.avgWaitTime}</span></p>
                          <p>Peak hours: <span className="font-medium text-gray-700">{dayStatus.peakHours}</span></p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}