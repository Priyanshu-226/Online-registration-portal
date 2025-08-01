// New code for registration-form.tsx
"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, User, FileText, Calendar, CheckCircle2, Upload, ArrowLeft, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface RegistrationFormProps {
  onBack: () => void
}

interface StudentDetails {
  fullName: string
  fatherName: string
  motherName: string
  dateOfBirth: string
  gender: string
  category: string
  email: string
  phone: string
  aadharNumber: string
  parentsPhone: string
  permanentAddress: string
  state: string
  district: string
  pincode: string
  branch: string
  jeeMainRank: string
  class10Percentage: string
  class12Percentage: string
  visitDate: string
}

interface DocumentStatus {
  name: string
  status: "pending" | "verified" | "rejected"
  suggestions?: string[]
  file?: File
}

export default function RegistrationForm({ onBack }: RegistrationFormProps) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const [studentDetails, setStudentDetails] = useState<StudentDetails>({
    fullName: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    gender: "",
    category: "",
    email: "",
    phone: "",
    aadharNumber: "",
    parentsPhone: "",
    permanentAddress: "",
    state: "",
    district: "",
    pincode: "",
    branch: "",
    jeeMainRank: "",
    class10Percentage: "",
    class12Percentage: "",
    visitDate: "",
  })

  const [documents, setDocuments] = useState<DocumentStatus[]>([
    // Required Documents
    { name: "Registration Form", status: "pending" },
    { name: "Institute Fee Receipt", status: "pending" },
    { name: "Aadhar Card", status: "pending" },
    { name: "JEE Main Scorecard", status: "pending" },
    { name: "Transfer Certificate", status: "pending" },
    { name: "Passport Size Photo", status: "pending" },
    { name: "Class 12th Marksheet", status: "pending" },
    { name: "Class 10th Marksheet", status: "pending" },
    // Optional Documents
    { name: "Income Certificate", status: "pending" },
    { name: "Caste Certificate", status: "pending" },
    { name: "Hostel Fee Receipt", status: "pending" },
    { name: "Gap Certificate", status: "pending" },
  ])

  const handleInputChange = (field: keyof StudentDetails, value: string) => {
    setStudentDetails((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (index: number, file: File) => {
    setDocuments((prev) =>
      prev.map((doc, i) =>
        i === index
          ? {
              ...doc,
              status: "verified",
              file,
            }
          : doc,
      ),
    )

    toast({
      title: "Document Uploaded",
      description: `${documents[index].name} has been uploaded and verified successfully.`,
    })
  }
  
  const handleSubmitRegistration = () => {
    setLoading(true);

    try {
      const existingRegistrationsString = localStorage.getItem("registrations");
      const existingRegistrations = existingRegistrationsString ? JSON.parse(existingRegistrationsString) : [];

      const registrationId = `REG-2024-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      const submittedAt = new Date().toISOString();

      const newRegistration = {
        registration_id: registrationId,
        studentDetails: studentDetails,
        documents: documents.filter((doc) => doc.file),
        status: "submitted",
        created_at: submittedAt,
      };

      const updatedRegistrations = [...existingRegistrations, newRegistration];
      localStorage.setItem("registrations", JSON.stringify(updatedRegistrations));
      localStorage.setItem("currentRegistrationId", registrationId);

      toast({
        title: "Registration Submitted",
        description: `Your registration has been submitted successfully. Registration ID: ${registrationId}`,
      });

      setStep(4);
    } catch (error) {
      console.error("Error submitting registration to local storage:", error);
      toast({
        title: "Submission Failed",
        description: "There was an error saving your registration. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStepIcon = (stepNumber: number) => {
    const icons = [User, FileText, Calendar, CheckCircle2]
    const Icon = icons[stepNumber - 1]
    return <Icon className="h-5 w-5" />
  }

  const getStepTitle = (stepNumber: number) => {
    const titles = ["Personal Details", "Documents", "Schedule Visit", "Review & Submit"]
    return titles[stepNumber - 1]
  }

  const isStep1Complete =
    studentDetails.fullName &&
    studentDetails.email &&
    studentDetails.phone &&
    studentDetails.aadharNumber &&
    studentDetails.parentsPhone &&
    studentDetails.branch

  const isStep2Complete = documents.slice(0, 8).filter((doc) => doc.status === "verified").length >= 8

  const isStep3Complete = studentDetails.visitDate

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-2xl shadow-2xl p-8 mb-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-full">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">NIT Hamirpur</h1>
                  <p className="text-blue-100">Fresher Registration Portal</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-300" />
                <span className="text-sm">Step {step} of 4</span>
              </div>
            </div>

            {/* Step Navigation */}
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ${
                      step === stepNumber
                        ? "bg-white text-blue-600 shadow-lg scale-105"
                        : step > stepNumber
                          ? "bg-green-500/80 text-white"
                          : "bg-white/20 text-white/80"
                    }`}
                  >
                    {getStepIcon(stepNumber)}
                    <span className="font-semibold">{getStepTitle(stepNumber)}</span>
                  </div>
                  {stepNumber < 4 && (
                    <div
                      className={`w-16 h-1 mx-3 rounded-full transition-all duration-300 ${
                        step > stepNumber ? "bg-green-400" : "bg-white/30"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Personal Details */}
          {step === 1 && (
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    Personal Details
                  </h2>
                  <p className="text-gray-600">Please provide your accurate personal and academic information</p>
                </div>

                {/* Personal Information */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-gray-700 font-semibold flex items-center gap-2">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        value={studentDetails.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fatherName" className="text-gray-700 font-semibold">
                        Father's Name
                      </Label>
                      <Input
                        id="fatherName"
                        value={studentDetails.fatherName}
                        onChange={(e) => handleInputChange("fatherName", e.target.value)}
                        placeholder="Enter father's name"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motherName" className="text-gray-700 font-semibold">
                        Mother's Name
                      </Label>
                      <Input
                        id="motherName"
                        value={studentDetails.motherName}
                        onChange={(e) => handleInputChange("motherName", e.target.value)}
                        placeholder="Enter mother's name"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth" className="text-gray-700 font-semibold">
                        Date of Birth
                      </Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={studentDetails.dateOfBirth}
                        onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender" className="text-gray-700 font-semibold">
                        Gender
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("gender", value)}>
                        <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300">
                          <SelectValue placeholder="Select Gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-gray-700 font-semibold">
                        Category
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="obc">OBC</SelectItem>
                          <SelectItem value="sc">SC</SelectItem>
                          <SelectItem value="st">ST</SelectItem>
                          <SelectItem value="ews">EWS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700 font-semibold flex items-center gap-2">
                        Email <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={studentDetails.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="Enter email address"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-700 font-semibold flex items-center gap-2">
                        Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="phone"
                        value={studentDetails.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Enter phone number"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="aadharNumber" className="text-gray-700 font-semibold flex items-center gap-2">
                        Aadhar Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="aadharNumber"
                        value={studentDetails.aadharNumber}
                        onChange={(e) => handleInputChange("aadharNumber", e.target.value)}
                        placeholder="Enter 12-digit Aadhar number"
                        maxLength={12}
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentsPhone" className="text-gray-700 font-semibold flex items-center gap-2">
                        Parents Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="parentsPhone"
                        value={studentDetails.parentsPhone}
                        onChange={(e) => handleInputChange("parentsPhone", e.target.value)}
                        placeholder="Enter parents phone number"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Details */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Address Details</h3>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="permanentAddress" className="text-gray-700 font-semibold flex items-center gap-2">
                        Permanent Address <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="permanentAddress"
                        value={studentDetails.permanentAddress}
                        onChange={(e) => handleInputChange("permanentAddress", e.target.value)}
                        placeholder="Enter permanent address"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                        rows={4}
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="state" className="text-gray-700 font-semibold">
                          State
                        </Label>
                        <Input
                          id="state"
                          value={studentDetails.state}
                          onChange={(e) => handleInputChange("state", e.target.value)}
                          placeholder="Enter state"
                          className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="district" className="text-gray-700 font-semibold">
                          District
                        </Label>
                        <Input
                          id="district"
                          value={studentDetails.district}
                          onChange={(e) => handleInputChange("district", e.target.value)}
                          placeholder="Enter district"
                          className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="pincode" className="text-gray-700 font-semibold">
                          Pincode
                        </Label>
                        <Input
                          id="pincode"
                          value={studentDetails.pincode}
                          onChange={(e) => handleInputChange("pincode", e.target.value)}
                          placeholder="Enter pincode"
                          className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Academic Details */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-2 rounded-lg">
                      <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Academic Details</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="branch" className="text-gray-700 font-semibold flex items-center gap-2">
                        Branch <span className="text-red-500">*</span>
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("branch", value)}>
                        <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300">
                          <SelectValue placeholder="Select Branch" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cse">Computer Science Engineering</SelectItem>
                          <SelectItem value="dual-cse">Dual Computer Science Engineering</SelectItem>
                          <SelectItem value="ece">Electronics & Communication Engineering</SelectItem>
                          <SelectItem value="dual-ece">Dual Electronics & Communication Engineering</SelectItem>
                          <SelectItem value="me">Mechanical Engineering</SelectItem>
                          <SelectItem value="ce">Civil Engineering</SelectItem>
                          <SelectItem value="ee">Electrical Engineering</SelectItem>
                          <SelectItem value="che">Chemical Engineering</SelectItem>
                          <SelectItem value="mac">Mathematics and Computing</SelectItem>
                          <SelectItem value="ep">Engineering Physics</SelectItem>
                          <SelectItem value="mse">Material Science Engineering</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jeeMainRank" className="text-gray-700 font-semibold">
                        JEE Main Rank
                      </Label>
                      <Input
                        id="jeeMainRank"
                        value={studentDetails.jeeMainRank}
                        onChange={(e) => handleInputChange("jeeMainRank", e.target.value)}
                        placeholder="Enter JEE Main rank"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="class10Percentage" className="text-gray-700 font-semibold">
                        Class 10 Percentage
                      </Label>
                      <Input
                        id="class10Percentage"
                        value={studentDetails.class10Percentage}
                        onChange={(e) => handleInputChange("class10Percentage", e.target.value)}
                        placeholder="Enter Class 10 percentage"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="class12Percentage" className="text-gray-700 font-semibold">
                        Class 12 Percentage
                      </Label>
                      <Input
                        id="class12Percentage"
                        value={studentDetails.class12Percentage}
                        onChange={(e) => handleInputChange("class12Percentage", e.target.value)}
                        placeholder="Enter Class 12 percentage"
                        className="border-2 border-gray-200 focus:border-blue-500 rounded-lg p-3 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={() => setStep(2)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    disabled={!isStep1Complete}
                  >
                    Next: Documents
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Documents */}
          {step === 2 && (
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    Upload Documents
                  </h2>
                  <p className="text-gray-600">Please upload all required documents for verification</p>
                </div>

                {/* Required Documents */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-red-500 to-pink-600 p-2 rounded-lg">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Required Documents</h3>
                    <Badge className="bg-red-100 text-red-800 border-red-200">Mandatory</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {documents.slice(0, 8).map((doc, index) => {
                      const getStatusColor = (status: string) => {
                        switch (status) {
                          case "verified":
                            return "border-green-400 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg"
                          case "rejected":
                            return "border-red-400 bg-gradient-to-br from-red-50 to-pink-50 shadow-lg"
                          case "pending":
                            return "border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-lg"
                          default:
                            return "border-gray-300 bg-gradient-to-br from-white to-gray-50 hover:border-blue-400 hover:shadow-lg"
                        }
                      }

                      const getStatusIcon = (status: string) => {
                        switch (status) {
                          case "verified":
                            return <CheckCircle2 className="h-6 w-6 text-green-500" />
                          case "rejected":
                            return <Upload className="h-6 w-6 text-red-500" />
                          case "pending":
                            return <Upload className="h-6 w-6 text-yellow-500 animate-pulse" />
                          default:
                            return null
                        }
                      }

                      return (
                        <div
                          key={index}
                          className={`border-2 border-dashed rounded-xl p-6 transition-all duration-300 ${getStatusColor(doc.status)}`}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900">{doc.name}</h4>
                            {getStatusIcon(doc.status)}
                          </div>

                          {doc.status === "verified" && doc.file ? (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-green-200">
                                <FileText className="h-5 w-5 text-gray-500" />
                                <span className="text-sm text-gray-600 font-medium">{doc.file.name}</span>
                              </div>
                              <div className="text-sm text-green-600 font-semibold flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4" />
                                Document uploaded successfully
                              </div>
                              <Input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) handleFileUpload(index, file)
                                }}
                                disabled={loading}
                                className="text-sm border-2 border-gray-200 rounded-lg"
                              />
                              <button className="text-sm text-blue-600 hover:text-blue-800 underline font-medium">
                                Replace Document
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="flex flex-col items-center justify-center py-10 text-gray-500 hover:text-gray-700 transition-colors duration-300 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400">
                                <Upload className="h-10 w-10 mb-3" />
                                <p className="text-sm font-semibold">Click to upload</p>
                                <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 5MB)</p>
                              </div>
                              <Input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) handleFileUpload(index, file)
                                }}
                                disabled={loading}
                                className="cursor-pointer border-2 border-gray-200 rounded-lg"
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Optional Documents */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-2 rounded-lg">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Optional Documents</h3>
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200">Optional</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {documents.slice(8).map((doc, index) => {
                      const actualIndex = index + 8
                      const getStatusColor = (status: string) => {
                        switch (status) {
                          case "verified":
                            return "border-green-400 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg"
                          case "rejected":
                            return "border-red-400 bg-gradient-to-br from-red-50 to-pink-50 shadow-lg"
                          case "pending":
                            return "border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-lg"
                          default:
                            return "border-gray-300 bg-gradient-to-br from-white to-gray-50 hover:border-blue-400 hover:shadow-lg"
                        }
                      }

                      const getStatusIcon = (status: string) => {
                        switch (status) {
                          case "verified":
                            return <CheckCircle2 className="h-6 w-6 text-green-500" />
                          case "rejected":
                            return <Upload className="h-6 w-6 text-red-500" />
                          case "pending":
                            return <Upload className="h-6 w-6 text-yellow-500 animate-pulse" />
                          default:
                            return null
                        }
                      }

                      return (
                        <div
                          key={actualIndex}
                          className={`border-2 border-dashed rounded-xl p-6 transition-all duration-300 ${getStatusColor(doc.status)}`}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900">{doc.name}</h4>
                            {getStatusIcon(doc.status)}
                          </div>

                          {doc.status === "verified" && doc.file ? (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-green-200">
                                <FileText className="h-5 w-5 text-gray-500" />
                                <span className="text-sm text-gray-600 font-medium">{doc.file.name}</span>
                              </div>
                              <div className="text-sm text-green-600 font-semibold flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4" />
                                Document verified successfully
                              </div>
                              <Input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) handleFileUpload(actualIndex, file)
                                }}
                                disabled={loading}
                                className="text-sm border-2 border-gray-200 rounded-lg"
                              />
                              <button className="text-sm text-blue-600 hover:text-blue-800 underline font-medium">
                                Replace Document
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="flex flex-col items-center justify-center py-10 text-gray-500 hover:text-gray-700 transition-colors duration-300 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400">
                                <Upload className="h-10 w-10 mb-3" />
                                <p className="text-sm font-semibold">Click to upload</p>
                                <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 5MB)</p>
                              </div>
                              <Input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) handleFileUpload(actualIndex, file)
                                }}
                                disabled={loading}
                                className="cursor-pointer border-2 border-gray-200 rounded-lg"
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Upload Progress Summary */}
                <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-blue-800">Upload Progress</span>
                    <span className="text-sm text-blue-600 font-semibold">
                      {documents.filter((doc) => doc.status === "verified").length} / {documents.length} completed
                    </span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-3 mb-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                      style={{
                        width: `${(documents.filter((doc) => doc.status === "verified").length / documents.length) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-blue-700 font-medium">
                    All 8 required documents must be uploaded to proceed to the next step
                  </p>
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl font-semibold border-2 hover:bg-gray-50"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    disabled={!isStep2Complete}
                  >
                    Next: Schedule Visit ({documents.slice(0, 8).filter((doc) => doc.status === "verified").length}/8
                    required)
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Schedule Visit */}
          {step === 3 && (
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    Schedule Visit
                  </h2>
                  <p className="text-gray-600">Choose your preferred time slot for physical verification</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {[
                    { day: "Day 1", date: "2024-08-20", timeSlot: "Morning (9:00 AM - 1:00 PM)" },
                    { day: "Day 1", date: "2024-08-20", timeSlot: "Evening (2:00 PM - 6:00 PM)" },
                    { day: "Day 2", date: "2024-08-21", timeSlot: "Morning (9:00 AM - 1:00 PM)" },
                    { day: "Day 2", date: "2024-08-21", timeSlot: "Evening (2:00 PM - 6:00 PM)" },
                    { day: "Day 3", date: "2024-08-22", timeSlot: "Morning (9:00 AM - 1:00 PM)" },
                    { day: "Day 3", date: "2024-08-22", timeSlot: "Evening (2:00 PM - 6:00 PM)" },
                    { day: "Day 4", date: "2024-08-23", timeSlot: "Morning (9:00 AM - 1:00 PM)" },
                    { day: "Day 4", date: "2024-08-23", timeSlot: "Evening (2:00 PM - 6:00 PM)" },
                  ].map((option) => (
                    <div
                      key={`${option.date}-${option.timeSlot}`}
                      className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                        studentDetails.visitDate === `${option.date}-${option.timeSlot}`
                          ? "border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-100 shadow-xl scale-105"
                          : "border-gray-200 bg-gradient-to-br from-white to-gray-50 hover:border-blue-300 hover:shadow-lg"
                      }`}
                      onClick={() => handleInputChange("visitDate", `${option.date}-${option.timeSlot}`)}
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-lg text-gray-800">{option.day}</h3>
                        <Badge
                          variant="outline"
                          className={`${
                            option.timeSlot.includes("Morning")
                              ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                              : "bg-purple-100 text-purple-800 border-purple-300"
                          }`}
                        >
                          {option.timeSlot.includes("Morning") ? "Morning" : "Evening"}
                        </Badge>
                      </div>
                      <p className="text-gray-600 font-semibold mb-2">{option.date}</p>
                      <p className="text-sm text-gray-500">{option.timeSlot}</p>
                    </div>
                  ))}
                </div>

                {studentDetails.visitDate && (
                  <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                      <p className="text-green-800 font-semibold">
                        Visit scheduled for: <strong>{studentDetails.visitDate}</strong>
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl font-semibold border-2 hover:bg-gray-50"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleSubmitRegistration}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    disabled={!isStep3Complete || loading}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Submitting...
                      </div>
                    ) : (
                      "Submit Registration"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-10 text-center">
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                  <CheckCircle2 className="h-12 w-12 text-white" />
                </div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-6">
                  Registration Successful!
                </h2>
                <p className="text-gray-600 text-lg mb-8">Your registration has been submitted successfully</p>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl mb-8 border border-blue-200">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Star className="h-6 w-6 text-yellow-500" />
                    <p className="font-bold text-xl text-gray-800">
                      Registration ID: {localStorage.getItem("currentRegistrationId")}
                    </p>
                    <Star className="h-6 w-6 text-yellow-500" />
                  </div>
                  <p className="text-blue-700 font-medium mb-6">Please save this ID for future reference</p>

                  <div className="bg-white p-6 rounded-xl border border-blue-200 text-left">
                    <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      Visit Details
                    </h3>
                    <div className="space-y-2 text-gray-700">
                      <p>
                        <strong>Date:</strong> {studentDetails.visitDate}
                      </p>
                      <p>
                        <strong>Venue:</strong> Auditorium, NIT Hamirpur
                      </p>
                      <p>
                        <strong>Time:</strong> 9:00 AM - 5:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={onBack}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Back to Home
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}