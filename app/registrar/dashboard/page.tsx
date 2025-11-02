"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { FileText, Clock, CheckCircle, AlertCircle, Users, GraduationCap, TrendingUp, Calendar } from "lucide-react"

interface ApprovalRequest {
  id: string
  studentName: string
  studentId: string
  type: string
  requestDate: string
  priority: string
  department: string
  status: "pending" | "approved" | "reviewed"
}

interface Activity {
  id: number
  action: string
  time: string
  status: "success" | "info" | "warning"
}

export default function RegistrarDashboard() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [pendingApprovals, setPendingApprovals] = useState<ApprovalRequest[]>([
    {
      id: "TR001",
      studentName: "John Doe",
      studentId: "STU001",
      type: "Official Transcript",
      requestDate: "2024-01-15",
      priority: "High",
      department: "Computer Science",
      status: "pending",
    },
    {
      id: "TR002",
      studentName: "Jane Smith",
      studentId: "STU002",
      type: "Academic Record",
      requestDate: "2024-01-14",
      priority: "Medium",
      department: "Mathematics",
      status: "pending",
    },
    {
      id: "TR003",
      studentName: "Mike Johnson",
      studentId: "STU003",
      type: "Degree Verification",
      requestDate: "2024-01-13",
      priority: "Low",
      department: "Engineering",
      status: "pending",
    },
  ])

  const [recentActivities, setRecentActivities] = useState<Activity[]>([
    {
      id: 1,
      action: "Transcript approved for John Doe",
      time: "5 minutes ago",
      status: "success",
    },
    {
      id: 2,
      action: "Grade verification completed",
      time: "15 minutes ago",
      status: "success",
    },
    {
      id: 3,
      action: "New transcript request received",
      time: "30 minutes ago",
      status: "info",
    },
    {
      id: 4,
      action: "Bulk transcript generation completed",
      time: "1 hour ago",
      status: "success",
    },
  ])

  const [stats, setStats] = useState({
    pendingApprovals: 23,
    transcriptsGenerated: 156,
    studentsProcessed: 2847,
    graduationCandidates: 234,
  })

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "registrar") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  const handleApprove = (requestId: string) => {
    setPendingApprovals(prev => 
      prev.filter(request => request.id !== requestId)
    )

    // Update stats
    setStats(prev => ({
      ...prev,
      pendingApprovals: prev.pendingApprovals - 1,
      transcriptsGenerated: prev.transcriptsGenerated + 1
    }))

    // Add to recent activities
    const approvedRequest = pendingApprovals.find(req => req.id === requestId)
    if (approvedRequest) {
      const newActivity: Activity = {
        id: Date.now(),
        action: `Approved ${approvedRequest.type.toLowerCase()} for ${approvedRequest.studentName}`,
        time: "Just now",
        status: "success"
      }
      setRecentActivities(prev => [newActivity, ...prev.slice(0, 4)])
    }

    // In a real app, you would make an API call here
    console.log(`Approved request: ${requestId}`)
  }

  const handleReview = (requestId: string) => {
    setPendingApprovals(prev =>
      prev.map(request =>
        request.id === requestId 
          ? { ...request, status: "reviewed" }
          : request
      )
    )

    // Add to recent activities
    const reviewedRequest = pendingApprovals.find(req => req.id === requestId)
    if (reviewedRequest) {
      const newActivity: Activity = {
        id: Date.now(),
        action: `Reviewed ${reviewedRequest.type.toLowerCase()} for ${reviewedRequest.studentName}`,
        time: "Just now",
        status: "info"
      }
      setRecentActivities(prev => [newActivity, ...prev.slice(0, 4)])
    }

    // In a real app, you would make an API call here
    console.log(`Marked as reviewed: ${requestId}`)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-500 text-white shadow-sm"
      case "Medium":
        return "bg-yellow-500 text-white shadow-sm"
      case "Low":
        return "bg-green-500 text-white shadow-sm"
      default:
        return "bg-gray-500 text-white shadow-sm"
    }
  }
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "reviewed":
        return "bg-blue-500 text-white shadow-sm"
      case "approved":
        return "bg-green-500 text-white shadow-sm"
      default:
        return "bg-gray-500 text-white shadow-sm"
    }
  }

  const displayStats = [
    {
      title: "Pending Approvals",
      value: stats.pendingApprovals.toString(),
      change: "+5",
      icon: Clock,
      color: "text-orange-600",
    },
    {
      title: "Transcripts Generated",
      value: stats.transcriptsGenerated.toString(),
      change: "+12",
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Students Processed",
      value: stats.studentsProcessed.toLocaleString(),
      change: "+45",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Graduation Candidates",
      value: stats.graduationCandidates.toString(),
      change: "+8",
      icon: GraduationCap,
      color: "text-purple-600",
    },
  ]

  if (!userRole) return null

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Registrar Dashboard" userRole={userRole} />

      <main className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {displayStats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-green-600">{stat.change}</span> from yesterday
                      </p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pending Approvals */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>Transcript requests awaiting your approval</CardDescription>
                </div>
                <Button size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((request) => (
                  <div key={request.id} className="p-6 rounded-xl border bg-white shadow-sm hover:shadow-md transition-all duration-200">
                  {/* Header Section */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-lg text-gray-900">{request.studentName}</h4>
                        <span className="text-sm px-2 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                          {request.studentId}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {request.department} • {request.type}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={`px-3 py-1.5 font-medium ${getPriorityColor(request.priority)} border-0`}>
                        {request.priority}
                      </Badge>
                      {request.status !== "pending" && (
                        <Badge className={`px-3 py-1.5 font-medium ${getStatusColor(request.status)} border-0`}>
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </Badge>
                      )}
                    </div>
                  </div>
                
                  {/* Divider */}
                  <div className="border-t border-gray-100 my-4" />
                
                  {/* Footer Section */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{request.requestDate}</span>
                      </div>
                      <div className="w-1 h-1 bg-gray-300 rounded-full" />
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        request.status === "pending" 
                          ? "bg-orange-100 text-orange-700" 
                          : request.status === "reviewed"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button 
                        size="sm" 
                        variant={request.status === "reviewed" ? "secondary" : "outline"}
                        onClick={() => handleReview(request.id)}
                        disabled={request.status === "reviewed"}
                        className={`px-4 py-2 font-medium transition-all ${
                          request.status === "reviewed" 
                            ? "bg-gray-100 text-gray-600 cursor-not-allowed" 
                            : "hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                        }`}
                      >
                        {request.status === "reviewed" ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Reviewed
                          </>
                        ) : (
                          <>
                            <FileText className="w-4 h-4 mr-2" />
                            Review
                          </>
                        )}
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => handleApprove(request.id)}
                        className="px-4 py-2 font-medium bg-green-600 hover:bg-green-700 text-white transition-colors shadow-sm hover:shadow-md"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </div>
                  </div>
                </div>
                ))}
                {pendingApprovals.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                    <p>All caught up! No pending approvals.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest registrar activities and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    {activity.status === "success" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : activity.status === "info" ? (
                      <AlertCircle className="w-5 h-5 text-blue-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-600" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Workflow Status */}
          <Card>
            <CardHeader>
              <CardTitle>Workflow Status</CardTitle>
              <CardDescription>Current processing pipeline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Pending Review</span>
                  <span>{pendingApprovals.length}</span>
                </div>
                <Progress value={(pendingApprovals.length / 23) * 100} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>In Processing</span>
                  <span>12</span>
                </div>
                <Progress value={40} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Ready for Delivery</span>
                  <span>8</span>
                </div>
                <Progress value={25} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Completed Today</span>
                  <span>45</span>
                </div>
                <Progress value={90} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Department Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Department Statistics</CardTitle>
              <CardDescription>Requests by department</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Computer Science</span>
                <span className="text-sm font-medium">45</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Engineering</span>
                <span className="text-sm font-medium">32</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Mathematics</span>
                <span className="text-sm font-medium">28</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Business</span>
                <span className="text-sm font-medium">21</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Arts</span>
                <span className="text-sm font-medium">18</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common registrar tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Transcript
                </Button>
                <Button variant="outline" className="justify-start">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Bulk Approval
                </Button>
                <Button variant="outline" className="justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Student Search
                </Button>
                <Button variant="outline" className="justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" className="justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Academic Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}