// app/status/page.tsx
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Search, CheckCircle, XCircle, Clock } from "lucide-react"
import Link from "next/link"

// Redefined Registration interface to match local storage data structure
interface Registration {
  registration_id: string;
  studentDetails: {
    fullName: string;
    fatherName: string;
    motherName: string;
    dateOfBirth: string;
    gender: string;
    category: string;
    email: string;
    phone: string;
    aadharNumber: string;
    parentsPhone: string;
    permanentAddress: string;
    state: string;
    district: string;
    pincode: string;
    branch: string;
    jeeMainRank: string;
    class10Percentage: string;
    class12Percentage: string;
    visitDate: string;
  };
  documents: {
    name: string;
    status: string;
    file: File;
  }[];
  status: "submitted" | "verified" | "approved" | "rejected";
  created_at: string;
  id?: string;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "submitted": return <Badge variant="secondary">Submitted</Badge>;
    case "verified": return <Badge variant="default">Verified</Badge>;
    case "approved": return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
    case "rejected": return <Badge variant="destructive">Rejected</Badge>;
    default: return <Badge variant="secondary">Unknown</Badge>;
  }
};

export default function StatusPage() {
  const [registrationIdInput, setRegistrationIdInput] = useState("");
  const [profile, setProfile] = useState<Registration | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProfile(null);
    setError("");

    try {
      const storedRegistrationsString = localStorage.getItem("registrations");
      if (storedRegistrationsString) {
        const registrations: Registration[] = JSON.parse(storedRegistrationsString);
        const foundProfile = registrations.find(
          (reg) => reg.registration_id.toLowerCase() === registrationIdInput.toLowerCase()
        );

        if (foundProfile) {
          setProfile(foundProfile);
        } else {
          setError("No registration found with that ID. Please check and try again.");
        }
      } else {
        setError("No registrations have been submitted yet.");
      }
    } catch (err) {
      console.error("Error searching for registration:", err);
      setError("An error occurred while searching. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Check Registration Status</CardTitle>
          <CardDescription>Enter your registration ID to view your application status.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <Label htmlFor="registrationId">Registration ID</Label>
              <Input
                id="registrationId"
                type="text"
                value={registrationIdInput}
                onChange={(e) => setRegistrationIdInput(e.target.value)}
                placeholder="e.g., REG-2024-ABCDEF"
                required
                className="mt-1"
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Searching..." : "View Status"}
            </Button>
            <div className="flex justify-center">
              <Link href="/" passHref>
                <Button variant="link">Back to Home</Button>
              </Link>
            </div>
          </form>

          {profile && (
            <div className="mt-8 border-t pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Profile Details</h3>
                {getStatusBadge(profile.status)}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="font-medium">Full Name</Label>
                  <p className="text-sm text-gray-600">{profile.studentDetails.fullName}</p>
                </div>
                <div>
                  <Label className="font-medium">Registration ID</Label>
                  <p className="text-sm text-gray-600">{profile.registration_id}</p>
                </div>
                <div>
                  <Label className="font-medium">Email</Label>
                  <p className="text-sm text-gray-600">{profile.studentDetails.email}</p>
                </div>
                <div>
                  <Label className="font-medium">Visit Date</Label>
                  <p className="text-sm text-gray-600">{profile.studentDetails.visitDate}</p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-8 text-center text-red-600">
              <p>{error}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}