"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Eye, Download, Plus, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

export default function RequestHistory() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [requests, setRequests] = useState([
    {
      id: "TR001",
      type: "Official Transcript",
      purpose: "Job Application",
      requestDate: "2024-01-15",
      status: "Processing",
      estimatedCompletion: "2024-01-22",
      cost: 50,
      paymentStatus: "Paid",
      deliveryMethod: "Email",
      trackingNumber: "TRK123456",
    },
    {
      id: "TR002",
      type: "Unofficial Transcript",
      purpose: "Personal Records",
      requestDate: "2024-01-10",
      status: "Completed",
      completionDate: "2024-01-12",
      cost: 25,
      paymentStatus: "Paid",
      deliveryMethod: "Email",
      downloadLink: "available",
    },
    {
      id: "TR003",
      type: "Degree Verification",
      purpose: "Further Studies",
      requestDate: "2024-01-08",
      status: "Pending Payment",
      cost: 30,
      paymentStatus: "Pending",
      deliveryMethod: "Postal Mail",
    },
    {
      id: "TR004",
      type: "Official Transcript",
      purpose: "Immigration",
      requestDate: "2024-01-05",
      status: "Rejected",
      rejectionReason: "Incomplete information",
      cost: 50,
      paymentStatus: "Refunded",
      deliveryMethod: "Courier",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [filterType, setFilterType] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const role = localStorage.getItem("userRole")
      const isAuth = localStorage.getItem("isAuthenticated")

      if (!isAuth || role !== "student") {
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
    const requestId = request.id || ""
    const requestType = request.type || ""
    const requestPurpose = request.purpose || ""
    const requestStatus = request.status || ""

    const matchesSearch =
      searchValue === "" ||
      requestId.toLowerCase().includes(searchValue.toLowerCase()) ||
      requestType.toLowerCase().includes(searchValue.toLowerCase()) ||
      requestPurpose.toLowerCase().includes(searchValue.toLowerCase())

    const matchesStatus = !filterStatus || filterStatus === "all" || requestStatus === filterStatus
    const matchesType = !filterType || filterType === "all" || requestType === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Processing":
        return "bg-blue-100 text-blue-800"
      case "Pending Payment":
        return "bg-yellow-100 text-yellow-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      case "Cancelled":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Refunded":
        return "bg-blue-100 text-blue-800"
      case "Failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "Processing":
        return <Clock className="w-4 h-4 text-blue-600" />
      case "Pending Payment":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
      case "Rejected":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  const stats = {
    total: requests.length,
    completed: requests.filter((r) => r.status === "Completed").length,
    processing: requests.filter((r) => r.status === "Processing").length,
    pending: requests.filter((r) => r.status === "Pending Payment").length,
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Request History" userRole={userRole} />

      <main className="p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Requests</p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">{stats.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processing</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.processing}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Payment</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Request History</CardTitle>
                <CardDescription>Track all your transcript and document requests</CardDescription>
              </div>
              <Button onClick={() => router.push("/student/transcript-request")}>
                <Plus className="w-4 h-4 mr-2" />
                New Request
              </Button>
            </div>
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
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Processing">Processing</SelectItem>
                  <SelectItem value="Pending Payment">Pending Payment</SelectItem>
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
                    <TableHead>Type</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.id || ""}</TableCell>
                      <TableCell>{request.type || ""}</TableCell>
                      <TableCell>{request.purpose || ""}</TableCell>
                      <TableCell>{request.requestDate || ""}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(request.status || "")}
                          <Badge className={getStatusColor(request.status || "")}>{request.status || ""}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPaymentStatusColor(request.paymentStatus || "")}>
                          {request.paymentStatus || ""}
                        </Badge>
                      </TableCell>
                      <TableCell>${request.cost || 0}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          {request.status === "Completed" && request.downloadLink && (
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                          {request.status === "Pending Payment" && (
                            <Button size="sm" variant="outline">
                              Pay Now
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredRequests.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No requests found matching your criteria.</div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates on your requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Transcript TR002 completed and delivered</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50">
                <Clock className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Transcript TR001 is being processed</p>
                  <p className="text-xs text-muted-foreground">1 day ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Payment required for request TR003</p>
                  <p className="text-xs text-muted-foreground">3 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
