"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Eye, CheckCircle, XCircle, Clock, FileText, Download } from "lucide-react"

export default function TranscriptRequests() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [requests, setRequests] = useState([
    {
      id: "TR001",
      studentId: "STU001",
      studentName: "John Doe",
      email: "john.doe@university.edu",
      requestType: "Official Transcript",
      purpose: "Job Application",
      requestDate: "2024-01-15",
      status: "Pending",
      priority: "High",
      department: "Computer Science",
      paymentStatus: "Paid",
      amount: 50,
    },
    {
      id: "TR002",
      studentId: "STU002",
      studentName: "Jane Smith",
      email: "jane.smith@university.edu",
      requestType: "Unofficial Transcript",
      purpose: "Personal Records",
      requestDate: "2024-01-14",
      status: "Processing",
      priority: "Medium",
      department: "Mathematics",
      paymentStatus: "Paid",
      amount: 25,
    },
    {
      id: "TR003",
      studentId: "STU003",
      studentName: "Mike Johnson",
      email: "mike.johnson@university.edu",
      requestType: "Degree Verification",
      purpose: "Further Studies",
      requestDate: "2024-01-13",
      status: "Completed",
      priority: "Low",
      department: "Engineering",
      paymentStatus: "Paid",
      amount: 30,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [filterType, setFilterType] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userRole")
      const isAuth = localStorage.getItem("isAuthenticated")

      if (!isAuth || role !== "admin") {
        router.push("/login")
        return
      }

      setUserRole(role || "")
    }
  }, [router])

  if (!userRole) return null

  const filteredRequests = requests.filter((request) => {
    if (!request) return false

    const searchValue = searchTerm || ""
    const studentName = request.studentName || ""
    const studentId = request.studentId || ""
    const requestId = request.id || ""
    const requestType = request.requestType || ""
    const requestStatus = request.status || ""

    const matchesSearch =
      searchValue === "" ||
      studentName.toLowerCase().includes(searchValue.toLowerCase()) ||
      studentId.toLowerCase().includes(searchValue.toLowerCase()) ||
      requestId.toLowerCase().includes(searchValue.toLowerCase())

    const matchesStatus = !filterStatus || filterStatus === "all" || requestStatus === filterStatus
    const matchesType = !filterType || filterType === "all" || requestType === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Processing":
        return "bg-blue-100 text-blue-800"
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleApprove = (requestId: string) => {
    setRequests(requests.map((req) => (req.id === requestId ? { ...req, status: "Processing" } : req)))
  }

  const handleReject = (requestId: string) => {
    setRequests(requests.map((req) => (req.id === requestId ? { ...req, status: "Rejected" } : req)))
  }

  const pendingRequests = requests.filter((req) => req.status === "Pending")
  const processingRequests = requests.filter((req) => req.status === "Processing")
  const completedRequests = requests.filter((req) => req.status === "Completed")

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Transcript Requests" userRole={userRole} />

      <main className="p-6">
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Requests ({requests.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingRequests.length})</TabsTrigger>
            <TabsTrigger value="processing">Processing ({processingRequests.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedRequests.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card>
              <CardHeader>
                <CardTitle>All Transcript Requests</CardTitle>
                <CardDescription>Manage all transcript requests from students</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search requests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value || "")}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Processing">Processing</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-full sm:w-48">
                      <SelectValue placeholder="Filter by Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Official Transcript">Official Transcript</SelectItem>
                      <SelectItem value="Unofficial Transcript">Unofficial Transcript</SelectItem>
                      <SelectItem value="Degree Verification">Degree Verification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Requests Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Request ID</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Purpose</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium">{request.id || ""}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{request.studentName || ""}</div>
                              <div className="text-sm text-muted-foreground">{request.studentId || ""}</div>
                            </div>
                          </TableCell>
                          <TableCell>{request.requestType || ""}</TableCell>
                          <TableCell>{request.purpose || ""}</TableCell>
                          <TableCell>{request.requestDate || ""}</TableCell>
                          <TableCell>
                            <Badge className={getPriorityColor(request.priority || "")}>{request.priority || ""}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(request.status || "")}>{request.status || ""}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              {request.status === "Pending" && (
                                <>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-green-600 hover:text-green-700"
                                    onClick={() => handleApprove(request.id)}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-600 hover:text-red-700"
                                    onClick={() => handleReject(request.id)}
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                              {request.status === "Completed" && (
                                <Button variant="ghost" size="sm">
                                  <Download className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending">
            <Card>
              <CardHeader>
                <CardTitle>Pending Requests</CardTitle>
                <CardDescription>Requests awaiting approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="p-4 rounded-lg border">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium">{request.studentName || ""}</h4>
                          <p className="text-sm text-muted-foreground">
                            {request.studentId || ""} • {request.department || ""}
                          </p>
                        </div>
                        <Badge className={getPriorityColor(request.priority || "")}>{request.priority || ""}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-sm font-medium">Request Type</p>
                          <p className="text-sm text-muted-foreground">{request.requestType || ""}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Purpose</p>
                          <p className="text-sm text-muted-foreground">{request.purpose || ""}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">Requested: {request.requestDate || ""}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            Review
                          </Button>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApprove(request.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleReject(request.id)}>
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="processing">
            <Card>
              <CardHeader>
                <CardTitle>Processing Requests</CardTitle>
                <CardDescription>Requests currently being processed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processingRequests.map((request) => (
                    <div key={request.id} className="p-4 rounded-lg border bg-blue-50">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium">{request.studentName || ""}</h4>
                          <p className="text-sm text-muted-foreground">
                            {request.studentId || ""} • {request.requestType || ""}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <span className="text-sm text-blue-600">In Progress</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">Started: {request.requestDate || ""}</p>
                        <Button size="sm" variant="outline">
                          <FileText className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed">
            <Card>
              <CardHeader>
                <CardTitle>Completed Requests</CardTitle>
                <CardDescription>Successfully processed requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {completedRequests.map((request) => (
                    <div key={request.id} className="p-4 rounded-lg border bg-green-50">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium">{request.studentName || ""}</h4>
                          <p className="text-sm text-muted-foreground">
                            {request.studentId || ""} • {request.requestType || ""}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm text-green-600">Completed</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">Completed: {request.requestDate || ""}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          <Button size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
