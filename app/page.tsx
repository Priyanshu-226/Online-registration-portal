"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileCheck, Clock, Shield, GraduationCap, Users, Award } from "lucide-react"
import RegistrationForm from "@/components/registration-form"
import Link from "next/link"
import ConfigNotice from "@/components/config-notice"
import QueueStatus from "@/components/queue-status"

export default function HomePage() {
  const [currentView, setCurrentView] = useState<"home" | "register" | "queue-status">("home")

  if (currentView === "register") {
    return <RegistrationForm onBack={() => setCurrentView("home")} />
  }

  if (currentView === "queue-status") {
    return <QueueStatus onBack={() => setCurrentView("home")} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <GraduationCap className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              NIT HAMIRPUR
            </h1>
            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">Online Fresher Registration Portal </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                <Clock className="h-4 w-4 mr-2" />
                Registration Period: 4 Days
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                Academic Year 2025-26
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Configuration Notice */}
        <ConfigNotice />

        {/* Main Registration Card */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50 hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <FileCheck className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold">Start Your Registration Journey</CardTitle>
                    <CardDescription className="text-blue-100 text-lg">
                      Complete your fresher registration in simple steps
                    </CardDescription>
                  </div>
                </div>
                <Award className="h-12 w-12 text-white/80" />
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-green-800 font-medium">Personal & Academic Details</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full animate-pulse"></div>
                  <span className="text-blue-800 font-medium">Document Upload & Verification</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-pulse"></div>
                  <span className="text-purple-800 font-medium">Visit Date Selection</span>
                </div>
              </div>

              <div className="text-center">
                <Button
                  onClick={() => setCurrentView("register")}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Begin Registration
                  <FileCheck className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Our Registration System?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience a seamless, secure, and efficient registration process designed for your convenience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-blue-50 to-indigo-100">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FileCheck className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Document Verification</h3>
                <p className="text-gray-600 leading-relaxed">
                  Upload and verify your documents with our advanced manual review process ensuring accuracy and
                  authenticity
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-green-50 to-emerald-100">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Smart Scheduling</h3>
                <p className="text-gray-600 leading-relaxed">
                  Choose your preferred time slot for document verification visit with flexible morning and evening
                  options
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-purple-50 to-pink-100">
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Real-time Updates</h3>
                <p className="text-gray-600 leading-relaxed">
                  Get instant feedback on your registration status and document verification with live notifications
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-fit mx-auto mb-12">
          <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="flex justify-center space-x-4">
                <div className="group">
                  <div className="text-  font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                    
                  </div>
                   
                </div>
              
                <div className="group">
                  <div className="text-3xl font-bold text-purple-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                    24/7
                  </div>
                  <div className="text-gray-300">Support Available</div>
                </div>
                <div className="group">
                  <div className="text-3xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                    4 Days
                  </div>
                  <div className="text-gray-300">Registration Period</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin and Status Access */}
        <div className="text-center space-y-12">
          <Link href="/status" passHref>
            <Button
              variant="outline"
              className="bg-white/80 backdrop-blur-sm border-gray-500 hover:bg-pink-300 hover:shadow-lg transition-all duration-300 px-6 py-3"
            >
              <FileCheck className="h-7 w-5 mr-2 text-gray-800" />
              <span className="text-gray-700 font-medium">Check My Registration Status</span>
            </Button>
          </Link>
          <Link href="/admin">
            <Button
              variant="outline"
              className="bg-white/80 backdrop-blur-sm border-gray-500 hover:bg-pink-300 hover:shadow-lg transition-all duration-300 px-6 py-3"
            >
              <Shield className="h-7 w-5 mr-2 text-gray-800" />
              <span className="text-gray-700 font-medium">Admin Dashboard</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}