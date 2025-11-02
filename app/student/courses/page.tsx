"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Clock, User, FileText, Video, Download } from "lucide-react"

export default function StudentCourses() {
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

  const currentCourses = [
    {
      code: "CSC401",
      name: "Software Engineering",
      lecturer: "Dr. Smith",
      creditUnits: 3,
      schedule: "Mon, Wed, Fri - 10:00 AM",
      location: "Room 201, CS Building",
      progress: 75,
      attendance: 85,
      assignments: 3,
      completedAssignments: 2,
      nextClass: "2024-01-20 10:00 AM",
      description: "Advanced software engineering principles and practices",
    },
    {
      code: "CSC402",
      name: "Database Systems",
      lecturer: "Prof. Johnson",
      creditUnits: 3,
      schedule: "Tue, Thu - 2:00 PM",
      location: "Room 105, CS Building",
      progress: 60,
      attendance: 92,
      assignments: 4,
      completedAssignments: 3,
      nextClass: "2024-01-21 2:00 PM",
      description: "Database design, implementation, and management",
    },
    {
      code: "CSC403",
      name: "Computer Networks",
      lecturer: "Dr. Brown",
      creditUnits: 3,
      schedule: "Mon, Wed - 1:00 PM",
      location: "Room 301, CS Building",
      progress: 80,
      attendance: 78,
      assignments: 2,
      completedAssignments: 2,
      nextClass: "2024-01-22 1:00 PM",
      description: "Network protocols, architecture, and security",
    },
    {
      code: "MTH401",
      name: "Numerical Analysis",
      lecturer: "Prof. Davis",
      creditUnits: 3,
      schedule: "Tue, Thu - 11:00 AM",
      location: "Room 102, Math Building",
      progress: 45,
      attendance: 88,
      assignments: 5,
      completedAssignments: 2,
      nextClass: "2024-01-23 11:00 AM",
      description: "Numerical methods for solving mathematical problems",
    },
  ]

  const completedCourses = [
    {
      code: "CSC301",
      name: "Data Structures",
      lecturer: "Dr. Wilson",
      creditUnits: 3,
      semester: "2023/2024 First",
      grade: "A",
      points: 5,
    },
    {
      code: "CSC302",
      name: "Algorithms",
      lecturer: "Prof. Taylor",
      creditUnits: 3,
      semester: "2023/2024 First",
      grade: "A",
      points: 5,
    },
    {
      code: "MTH301",
      name: "Linear Algebra",
      lecturer: "Dr. Anderson",
      creditUnits: 3,
      semester: "2023/2024 First",
      grade: "B+",
      points: 4,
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

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="My Courses" userRole={userRole} />

      <main className="p-6">
        <Tabs defaultValue="current" className="space-y-6">
          <TabsList>
            <TabsTrigger value="current">Current Courses ({currentCourses.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed Courses ({completedCourses.length})</TabsTrigger>
            <TabsTrigger value="schedule">Class Schedule</TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {currentCourses.map((course) => (
                <Card key={course.code}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{course.code}</CardTitle>
                        <CardDescription>{course.name}</CardDescription>
                      </div>
                      <Badge variant="outline">{course.creditUnits} CU</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        {course.lecturer}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {course.schedule}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <BookOpen className="w-4 h-4" />
                        {course.location}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Course Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Attendance</span>
                            <span>{course.attendance}%</span>
                          </div>
                          <Progress value={course.attendance} className="h-2" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium">Assignments</p>
                          <p className="text-muted-foreground">
                            {course.completedAssignments}/{course.assignments} completed
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">Next Class</p>
                          <p className="text-muted-foreground">{course.nextClass}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <FileText className="w-4 h-4 mr-2" />
                          Materials
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Video className="w-4 h-4 mr-2" />
                          Lectures
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <Card>
              <CardHeader>
                <CardTitle>Completed Courses</CardTitle>
                <CardDescription>Courses you have successfully completed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {completedCourses.map((course) => (
                    <div key={course.code} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <h4 className="font-medium">{course.code}</h4>
                            <p className="text-sm text-muted-foreground">{course.name}</p>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <p>{course.lecturer}</p>
                            <p>{course.semester}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{course.creditUnits} Credit Units</p>
                          <p className="text-sm text-muted-foreground">{course.points} Grade Points</p>
                        </div>
                        <Badge className={getGradeColor(course.grade)}>{course.grade}</Badge>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Class Schedule</CardTitle>
                <CardDescription>Your weekly class timetable</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
                    <div key={day}>
                      <h4 className="font-medium mb-3">{day}</h4>
                      <div className="space-y-2">
                        {currentCourses
                          .filter((course) => course.schedule.includes(day.slice(0, 3)))
                          .map((course) => (
                            <div
                              key={course.code}
                              className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                            >
                              <div className="flex items-center gap-4">
                                <div className="text-sm font-medium">{course.schedule.split(" - ")[1]}</div>
                                <div>
                                  <p className="font-medium">{course.code}</p>
                                  <p className="text-sm text-muted-foreground">{course.name}</p>
                                </div>
                              </div>
                              <div className="text-right text-sm text-muted-foreground">
                                <p>{course.lecturer}</p>
                                <p>{course.location}</p>
                              </div>
                            </div>
                          ))}
                        {currentCourses.filter((course) => course.schedule.includes(day.slice(0, 3))).length === 0 && (
                          <p className="text-sm text-muted-foreground italic">No classes scheduled</p>
                        )}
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
