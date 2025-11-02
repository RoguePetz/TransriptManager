"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, FileText, TrendingUp, CheckCircle, Download, Calendar, Award } from "lucide-react"

export default function StudentDashboard() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "student") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  if (!userRole) return null

  const studentInfo = {
    name: "John Doe",
    studentId: "STU001",
    department: "Computer Science",
    program: "Bachelor of Science",
    level: "400",
    session: "2020/2024",
    cgpa: 3.75,
    creditUnits: 120,
  }

  const currentCourses = [
    {
      code: "CSC401",
      name: "Software Engineering",
      creditUnits: 3,
      lecturer: "Dr. Smith",
      progress: 75,
    },
    {
      code: "CSC402",
      name: "Database Systems",
      creditUnits: 3,
      lecturer: "Prof. Johnson",
      progress: 60,
    },
    {
      code: "CSC403",
      name: "Computer Networks",
      creditUnits: 3,
      lecturer: "Dr. Brown",
      progress: 80,
    },
    {
      code: "MTH401",
      name: "Numerical Analysis",
      creditUnits: 3,
      lecturer: "Prof. Davis",
      progress: 45,
    },
  ]

  const recentGrades = [
    {
      course: "CSC301",
      name: "Data Structures",
      grade: "A",
      points: 5,
      creditUnits: 3,
      semester: "2023/2024 Second",
    },
    {
      course: "MTH301",
      name: "Linear Algebra",
      grade: "B+",
      points: 4,
      creditUnits: 3,
      semester: "2023/2024 Second",
    },
    {
      course: "CSC302",
      name: "Algorithms",
      grade: "A",
      points: 5,
      creditUnits: 3,
      semester: "2023/2024 Second",
    },
  ]

  const transcriptRequests = [
    {
      id: "TR001",
      type: "Official Transcript",
      status: "Processing",
      requestDate: "2024-01-15",
      expectedDate: "2024-01-22",
    },
    {
      id: "TR002",
      type: "Unofficial Transcript",
      status: "Completed",
      requestDate: "2024-01-10",
      completedDate: "2024-01-12",
    },
  ]

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
        return "bg-green-100 text-green-800"
      case "B":
      case "B+":
        return "bg-blue-100 text-blue-800"
      case "C":
      case "C+":
        return "bg-yellow-100 text-yellow-800"
      case "D":
        return "bg-orange-100 text-orange-800"
      case "F":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Processing":
        return "bg-yellow-100 text-yellow-800"
      case "Pending":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Student Dashboard" userRole={userRole} />

      <main className="p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome back, {studentInfo.name}!</h2>
          <p className="text-muted-foreground">Here's your academic overview and recent activities.</p>
        </div>

        {/* Academic Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current CGPA</p>
                  <p className="text-3xl font-bold text-green-600">{studentInfo.cgpa}</p>
                  <p className="text-xs text-muted-foreground">Out of 5.0</p>
                </div>
                <Award className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Credit Units</p>
                  <p className="text-3xl font-bold">{studentInfo.creditUnits}</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current Level</p>
                  <p className="text-3xl font-bold">{studentInfo.level}</p>
                  <p className="text-xs text-muted-foreground">Level</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Courses</p>
                  <p className="text-3xl font-bold">{currentCourses.length}</p>
                  <p className="text-xs text-muted-foreground">This semester</p>
                </div>
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Current Courses */}
          <Card>
            <CardHeader>
              <CardTitle>Current Courses</CardTitle>
              <CardDescription>Your enrolled courses for this semester</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentCourses.map((course) => (
                  <div key={course.code} className="p-4 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{course.code}</h4>
                        <p className="text-sm text-muted-foreground">{course.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {course.lecturer} • {course.creditUnits} Credit Units
                        </p>
                      </div>
                      <Badge variant="outline">{course.progress}%</Badge>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Grades */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
              <CardDescription>Your latest academic performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentGrades.map((grade) => (
                  <div key={grade.course} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div>
                      <h4 className="font-medium">{grade.course}</h4>
                      <p className="text-sm text-muted-foreground">{grade.name}</p>
                      <p className="text-xs text-muted-foreground">{grade.semester}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getGradeColor(grade.grade)}>{grade.grade}</Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {grade.points} pts • {grade.creditUnits} CU
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Transcript Requests */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Transcript Requests</CardTitle>
                  <CardDescription>Track your transcript request status</CardDescription>
                </div>
                <Button size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  New Request
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transcriptRequests.map((request) => (
                  <div key={request.id} className="p-4 rounded-lg border">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{request.type}</h4>
                        <p className="text-sm text-muted-foreground">Request ID: {request.id}</p>
                      </div>
                      <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Requested: {request.requestDate}</p>
                      {request.status === "Processing" && <p>Expected: {request.expectedDate}</p>}
                      {request.status === "Completed" && <p>Completed: {request.completedDate}</p>}
                    </div>
                    {request.status === "Completed" && (
                      <Button size="sm" variant="outline" className="mt-2">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Academic Standing */}
          <Card>
            <CardHeader>
              <CardTitle>Academic Standing</CardTitle>
              <CardDescription>Your current academic status and achievements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h4 className="font-medium text-green-800">Good Standing</h4>
                </div>
                <p className="text-sm text-green-700">
                  You are in good academic standing with a CGPA of {studentInfo.cgpa}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Graduation Progress</span>
                  <span className="text-sm font-medium">75%</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-xs text-muted-foreground">{studentInfo.creditUnits} of 160 credit units completed</p>
              </div>

              <div className="pt-4 border-t">
                <h5 className="font-medium mb-2">Achievements</h5>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm">Dean's List - 2023/2024</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">Academic Excellence Award</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used student services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2">
                <FileText className="w-6 h-6" />
                Request Transcript
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <BookOpen className="w-6 h-6" />
                View Grades
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Calendar className="w-6 h-6" />
                Academic Calendar
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Download className="w-6 h-6" />
                Download Documents
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
