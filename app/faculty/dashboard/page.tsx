"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Users, FileText, TrendingUp, Clock, CheckCircle } from "lucide-react"

export default function FacultyDashboard() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "faculty") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  if (!userRole) return null

  const facultyInfo = {
    name: "Dr. Sarah Johnson",
    department: "Computer Science",
    title: "Associate Professor",
    courses: 4,
    students: 156,
  }

  const stats = [
    {
      title: "Active Courses",
      value: "4",
      change: "+1",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: "156",
      change: "+12",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Pending Grades",
      value: "23",
      change: "-5",
      icon: FileText,
      color: "text-orange-600",
    },
    {
      title: "Average Performance",
      value: "3.4",
      change: "+0.2",
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ]

  const courses = [
    {
      code: "CSC301",
      name: "Data Structures and Algorithms",
      students: 45,
      level: "300",
      semester: "2023/2024 Second",
      progress: 75,
      pendingGrades: 8,
    },
    {
      code: "CSC401",
      name: "Software Engineering",
      students: 38,
      level: "400",
      semester: "2023/2024 Second",
      progress: 60,
      pendingGrades: 12,
    },
    {
      code: "CSC501",
      name: "Advanced Algorithms",
      students: 25,
      level: "500",
      semester: "2023/2024 Second",
      progress: 45,
      pendingGrades: 3,
    },
    {
      code: "CSC101",
      name: "Introduction to Programming",
      students: 48,
      level: "100",
      semester: "2023/2024 Second",
      progress: 80,
      pendingGrades: 0,
    },
  ]

  const recentActivities = [
    {
      id: 1,
      action: "Grades submitted for CSC301",
      time: "2 hours ago",
      status: "success",
    },
    {
      id: 2,
      action: "New assignment created for CSC401",
      time: "4 hours ago",
      status: "info",
    },
    {
      id: 3,
      action: "Student consultation scheduled",
      time: "6 hours ago",
      status: "info",
    },
    {
      id: 4,
      action: "Course material updated",
      time: "1 day ago",
      status: "success",
    },
  ]

  const upcomingTasks = [
    {
      id: 1,
      task: "Submit final grades for CSC401",
      dueDate: "2024-01-20",
      priority: "High",
      course: "CSC401",
    },
    {
      id: 2,
      task: "Prepare midterm exam for CSC501",
      dueDate: "2024-01-25",
      priority: "Medium",
      course: "CSC501",
    },
    {
      id: 3,
      task: "Review thesis proposals",
      dueDate: "2024-01-30",
      priority: "Low",
      course: "General",
    },
  ]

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

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Faculty Dashboard" userRole={userRole} />

      <main className="p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome back, {facultyInfo.name}!</h2>
          <p className="text-muted-foreground">
            {facultyInfo.title}, {facultyInfo.department} Department
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">
                        <span className={stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}>
                          {stat.change}
                        </span>{" "}
                        from last semester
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
          {/* My Courses */}
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
              <CardDescription>Current semester course overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courses.map((course) => (
                  <div key={course.code} className="p-4 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{course.code}</h4>
                        <p className="text-sm text-muted-foreground">{course.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {course.students} students • Level {course.level}
                        </p>
                      </div>
                      {course.pendingGrades > 0 && (
                        <Badge variant="outline" className="bg-orange-50 text-orange-700">
                          {course.pendingGrades} pending
                        </Badge>
                      )}
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Course Progress</span>
                      <span className="text-sm font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Your latest academic activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    {activity.status === "success" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-blue-600" />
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
              <CardDescription>Important deadlines and tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="p-4 rounded-lg border">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{task.task}</h4>
                        <p className="text-sm text-muted-foreground">{task.course}</p>
                      </div>
                      <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-muted-foreground">Due: {task.dueDate}</p>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>Student performance across your courses</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-green-50">
                  <div className="text-2xl font-bold text-green-600">85%</div>
                  <div className="text-sm text-muted-foreground">Pass Rate</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-blue-50">
                  <div className="text-2xl font-bold text-blue-600">3.4</div>
                  <div className="text-sm text-muted-foreground">Avg GPA</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">A Grades</span>
                  <span className="text-sm font-medium">35%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">B Grades</span>
                  <span className="text-sm font-medium">40%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">C Grades</span>
                  <span className="text-sm font-medium">20%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Below C</span>
                  <span className="text-sm font-medium">5%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used faculty tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2">
                <FileText className="w-6 h-6" />
                Enter Grades
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Users className="w-6 h-6" />
                View Students
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <BookOpen className="w-6 h-6" />
                Course Materials
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <TrendingUp className="w-6 h-6" />
                Performance Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
