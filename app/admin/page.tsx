"use client"

import { Label } from "@/components/ui/label"
import { useAdminAuth } from "@/hooks/use-admin-auth"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, TrendingUp, Search, Download, Eye, CheckCircle, XCircle, Clock, LogOut, FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import AdminLogin from "@/components/admin-login"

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

export default function AdminDashboard() {
  const { isAuthenticated, loading: authLoading, login, logout } = useAdminAuth();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [dayFilter, setDayFilter] = useState("all"); // New state for day filter
  const [timeFilter, setTimeFilter] = useState("all"); // New state for time filter
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);
  const [viewingDocuments, setViewingDocuments] = useState<Registration | null>(null);
  const { toast } = useToast();

  const [stats, setStats] = useState({
    total: 0,
    submitted: 0,
    verified: 0,
    approved: 0,
    rejected: 0,
    todayRegistrations: 0,
  });

  const filterRegistrations = () => {
    let filtered = registrations;
    if (searchTerm) {
      filtered = filtered.filter(
        (reg) =>
          reg.studentDetails.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.studentDetails.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.registration_id.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    if (statusFilter !== "all") {
      filtered = filtered.filter((reg) => reg.status === statusFilter);
    }
    if (branchFilter !== "all") {
      filtered = filtered.filter((reg) => reg.studentDetails.branch === branchFilter);
    }
    // Combined logic for day and time filters
    if (dayFilter !== "all" || timeFilter !== "all") {
      filtered = filtered.filter((reg) => {
        const visitDate = reg.studentDetails.visitDate.toLowerCase();
        const matchesDay = dayFilter === "all" || visitDate.includes(dayFilter);
        const matchesTime = timeFilter === "all" || visitDate.includes(timeFilter);
        return matchesDay && matchesTime;
      });
    }
    setFilteredRegistrations(filtered);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchRegistrations();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    filterRegistrations();
  }, [registrations, searchTerm, statusFilter, branchFilter, dayFilter, timeFilter]); // Added dayFilter and timeFilter to dependencies

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={login} />;
  }

  const fetchRegistrations = () => {
    setLoading(true);
    try {
      const storedRegistrationsString = localStorage.getItem("registrations");
      if (storedRegistrationsString) {
        const storedRegistrations: Registration[] = JSON.parse(storedRegistrationsString);
        setRegistrations(storedRegistrations);
        calculateStats(storedRegistrations);
      } else {
        setRegistrations([]);
        calculateStats([]);
      }
    } catch (error) {
      console.error("Error fetching registrations from local storage:", error);
      toast({
        title: "Error",
        description: "Failed to load registrations from local storage.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: Registration[]) => {
    const today = new Date().toDateString();
    const todayRegistrations = data.filter((reg) => new Date(reg.created_at).toDateString() === today).length;
    setStats({
      total: data.length,
      submitted: data.filter((r) => r.status === "submitted").length,
      verified: data.filter((r) => r.status === "verified").length,
      approved: data.filter((r) => r.status === "approved").length,
      rejected: data.filter((r) => r.status === "rejected").length,
      todayRegistrations,
    });
  };

  const updateRegistrationStatus = (id: string, status: Registration["status"]) => {
    try {
      const updatedRegistrations = registrations.map((reg) => 
        (reg.registration_id === id ? { ...reg, status } : reg)
      );
      localStorage.setItem("registrations", JSON.stringify(updatedRegistrations));
      setRegistrations(updatedRegistrations);
      toast({
        title: "Status Updated",
        description: `Registration status updated to ${status}`,
      });
    } catch (error) {
      console.error("Error updating status:", error);
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    }
  };

  const getBranchDisplayName = (branch: string) => {
    const branchNames: { [key: string]: string } = {
      cse: "CSE", "dual-cse": "Dual CSE", ece: "ECE", "dual-ece": "Dual ECE",
      me: "ME", ce: "CE", ee: "EE", che: "CHE",
      mac: "MAC", ep: "EP", mse: "MSE",
    };
    return branchNames[branch] || branch.toUpperCase();
  };

  const exportToCSV = () => {
    const headers = [
      "Registration ID", "Full Name", "Email", "Phone", "Aadhar Number", "Parents Phone",
      "Branch", "Father Name", "Mother Name", "Date of Birth", "Gender", "Category",
      "Address", "State", "District", "Pincode", "JEE Rank", "Class 10 %",
      "Class 12 %", "Visit Date", "Status", "Documents Count", "Created At",
    ];
    const csvContent = [
      headers.join(","),
      ...filteredRegistrations.map((reg) =>
        [
          reg.registration_id, reg.studentDetails.fullName, reg.studentDetails.email,
          reg.studentDetails.phone, reg.studentDetails.aadharNumber, reg.studentDetails.parentsPhone,
          reg.studentDetails.branch, reg.studentDetails.fatherName, reg.studentDetails.motherName,
          reg.studentDetails.dateOfBirth, reg.studentDetails.gender, reg.studentDetails.category,
          `"${reg.studentDetails.permanentAddress}"`, reg.studentDetails.state,
          reg.studentDetails.district, reg.studentDetails.pincode, reg.studentDetails.jeeMainRank,
          reg.studentDetails.class10Percentage, reg.studentDetails.class12Percentage,
          reg.studentDetails.visitDate, reg.status, reg.documents.length,
          new Date(reg.created_at).toLocaleString(),
        ].join(","),
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted": return <Clock className="h-4 w-4 text-yellow-600" />;
      case "verified": return <CheckCircle className="h-4 w-4 text-blue-600" />;
      case "approved": return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "rejected": return <XCircle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted": return <Badge variant="secondary">Submitted</Badge>;
      case "verified": return <Badge variant="default">Verified</Badge>;
      case "approved": return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case "rejected": return <Badge variant="destructive">Rejected</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Registration Information</h1>
              <p className="text-gray-600">Manage fresher registrations and applications</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold">{stats.total}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="text-sm text-gray-600">Submitted</p>
                    <p className="text-2xl font-bold">{stats.submitted}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Verified</p>
                    <p className="text-2xl font-bold">{stats.verified}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Approved</p>
                    <p className="text-2xl font-bold">{stats.approved}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="text-sm text-gray-600">Rejected</p>
                    <p className="text-2xl font-bold">{stats.rejected}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Today</p>
                    <p className="text-2xl font-bold">{stats.todayRegistrations}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <Tabs defaultValue="registrations" className="space-y-6">
            <TabsList>
              <TabsTrigger value="registrations">All Registrations</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            <TabsContent value="registrations">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Registration Management</CardTitle>
                      <CardDescription>View and manage all student registrations</CardDescription>
                    </div>
                    <Button onClick={exportToCSV} className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Export CSV
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search by name, email, or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="submitted">Submitted</SelectItem>
                        <SelectItem value="verified">Verified</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={branchFilter} onValueChange={setBranchFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by branch" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Branches</SelectItem>
                        <SelectItem value="cse">CSE</SelectItem>
                        <SelectItem value="dual-cse">Dual CSE</SelectItem>
                        <SelectItem value="ece">ECE</SelectItem>
                        <SelectItem value="dual-ece">Dual ECE</SelectItem>
                        <SelectItem value="me">ME</SelectItem>
                        <SelectItem value="ce">CE</SelectItem>
                        <SelectItem value="ee">EE</SelectItem>
                        <SelectItem value="che">CHE</SelectItem>
                        <SelectItem value="mac">MAC</SelectItem>
                        <SelectItem value="ep">EP</SelectItem>
                        <SelectItem value="mse">MSE</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex gap-2">
                      <Select value={dayFilter} onValueChange={setDayFilter}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Filter by day" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Days</SelectItem>
                          <SelectItem value="2024-08-20">Day 1</SelectItem>
                          <SelectItem value="2024-08-21">Day 2</SelectItem>
                          <SelectItem value="2024-08-22">Day 3</SelectItem>
                          <SelectItem value="2024-08-23">Day 4</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={timeFilter} onValueChange={setTimeFilter}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Filter by time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Times</SelectItem>
                          <SelectItem value="morning">Morning</SelectItem>
                          <SelectItem value="evening">Evening</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Registration ID</TableHead>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Branch</TableHead>
                          <TableHead>Visit Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Documents</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRegistrations.map((registration) => (
                          <TableRow key={registration.registration_id}>
                            <TableCell className="font-medium">{registration.registration_id}</TableCell>
                            <TableCell>{registration.studentDetails.fullName}</TableCell>
                            <TableCell>{registration.studentDetails.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{getBranchDisplayName(registration.studentDetails.branch)}</Badge>
                            </TableCell>
                            <TableCell>{registration.studentDetails.visitDate}</TableCell>
                            <TableCell>{getStatusBadge(registration.status)}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{registration.documents.length} docs</Badge>
                            </TableCell>
                            <TableCell>{new Date(registration.created_at).toLocaleDateString()}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedRegistration(registration)}
                                >
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setViewingDocuments(registration)}
                                  className="mr-1"
                                >
                                  <FileText className="h-3 w-3" />
                                </Button>
                                <Select
                                  value={registration.status}
                                  onValueChange={(value) =>
                                    updateRegistrationStatus(registration.registration_id, value as Registration["status"])
                                  }
                                >
                                  <SelectTrigger className="w-24 h-8">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="submitted">Submitted</SelectItem>
                                    <SelectItem value="verified">Verified</SelectItem>
                                    <SelectItem value="approved">Approved</SelectItem>
                                    <SelectItem value="rejected">Rejected</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  {filteredRegistrations.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No registrations found matching your criteria</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="analytics">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Branch Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {["cse", "dual-cse", "ece", "dual-ece", "me", "ce", "ee", "che", "mac", "ep", "mse"].map(
                        (branch) => {
                          const count = registrations.filter((r) => r.studentDetails.branch === branch).length;
                          const percentage = registrations.length > 0 ? (count / registrations.length) * 100 : 0;
                          return (
                            <div key={branch} className="flex items-center justify-between">
                              <span className="text-sm font-medium">{getBranchDisplayName(branch)}</span>
                              <div className="flex items-center gap-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                                </div>
                                <span className="text-sm text-gray-600">{count}</span>
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Status Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { status: "submitted", count: stats.submitted, color: "bg-yellow-500" },
                        { status: "verified", count: stats.verified, color: "bg-blue-500" },
                        { status: "approved", count: stats.approved, color: "bg-green-500" },
                        { status: "rejected", count: stats.rejected, color: "bg-red-500" },
                      ].map(({ status, count, color }) => {
                        const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
                        return (
                          <div key={status} className="flex items-center justify-between">
                            <span className="text-sm font-medium capitalize">{status}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }} />
                              </div>
                              <span className="text-sm text-gray-600">{count}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          {selectedRegistration && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Registration Details</CardTitle>
                    <Button variant="ghost" onClick={() => setSelectedRegistration(null)}>
                      ×
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Registration ID</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.registration_id}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Status</Label>
                      <div className="mt-1">{getStatusBadge(selectedRegistration.status)}</div>
                    </div>
                    <div>
                      <Label className="font-medium">Full Name</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.fullName}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Email</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.email}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Phone</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.phone}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Aadhar Number</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.aadharNumber}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Parents Phone</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.parentsPhone}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Branch</Label>
                      <p className="text-sm text-gray-600">{getBranchDisplayName(selectedRegistration.studentDetails.branch)}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Visit Date</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.visitDate}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="font-medium">Address</Label>
                    <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.permanentAddress}</p>
                    <p className="text-sm text-gray-600">
                      {selectedRegistration.studentDetails.district}, {selectedRegistration.studentDetails.state} - {selectedRegistration.studentDetails.pincode}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">Father's Name</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.fatherName}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Mother's Name</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.motherName}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Date of Birth</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.dateOfBirth}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Category</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.category.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-medium">JEE Main Rank</Label>
                      <p className="text-sm text-gray-600">{selectedRegistration.studentDetails.jeeMainRank || "Not provided"}</p>
                    </div>
                    <div>
                      <Label className="font-medium">Class 10 Percentage</Label>
                      <p className="text-sm text-gray-600">
                        {selectedRegistration.studentDetails.class10Percentage || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <Label className="font-medium">Class 12 Percentage</Label>
                      <p className="text-sm text-gray-600">
                        {selectedRegistration.studentDetails.class12Percentage || "Not provided"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <Label className="font-medium">Documents Uploaded</Label>
                    <p className="text-sm text-gray-600">{selectedRegistration.documents.length} documents</p>
                  </div>
                  <div>
                    <Label className="font-medium">Registration Date</Label>
                    <p className="text-sm text-gray-600">
                      {new Date(selectedRegistration.created_at).toLocaleString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          {viewingDocuments && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Documents - {viewingDocuments.studentDetails.fullName}</CardTitle>
                    <Button variant="ghost" onClick={() => setViewingDocuments(null)}>
                      ×
                    </Button>
                  </div>
                  <CardDescription>Registration ID: {viewingDocuments.registration_id}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm text-gray-500 mb-4">Note: Document previews are not available in this demo mode. The file names are saved locally.</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-4 text-green-700">Uploaded Documents</h3>
                      <div className="space-y-3">
                        {viewingDocuments.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <FileText className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium">{doc.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="default">Uploaded</Badge>
                              <Button size="sm" variant="outline" disabled>
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}