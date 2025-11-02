"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Download, Award, BarChart3 } from "lucide-react"

export default function StudentGrades() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [selectedSemester, setSelectedSemester] = useState("current")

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

  const currentGrades = [
    {
      code: "CSC401",
      name: "Software Engineering",
      ca1: 18,
      ca2: 19,
      exam: 58,
      total: 95,
      grade: "A",
      points: 5,
      creditUnits: 3,
      status: "Final",
    },
    {
      code: "CSC402",
      name: "Database Systems",
      ca1: 16,
      ca2: 17,
      exam: 52,
      total: 85,
      grade: "B+",
      points: 4,
      creditUnits: 3,
      status: "Final",
    },
    {
      code: "CSC403",
      name: "Computer Networks",
      ca1: 19,
      ca2: 18,
      exam: 60,
      total: 97,
      grade: "A",
      points: 5,
      creditUnits: 3,
      status: "Final",
    },
    {
      code: "MTH401",
      name: "Numerical Analysis",
      ca1: 15,
      ca2: 16,
      exam: "-",
      total: 31,
      grade: "Pending",
      points: 0,
      creditUnits: 3,
      status: "Pending",
    },
  ]

  const previousGrades = [
    {
      semester: "2023/2024 First",
      courses: [
        {
          code: "CSC301",
          name: "Data Structures",
          total: 88,
          grade: "A",
          points: 5,
          creditUnits: 3,
        },
        {
          code: "CSC302",
          name: "Algorithms",
          total: 92,
          grade: "A",
          points: 5,
          creditUnits: 3,
        },
        {
          code: "MTH301",
          name: "Linear Algebra",
          total: 76,
          grade: "B+",
          points: 4,
          creditUnits: 3,
        },
        {
          code: "PHY301",
          name: "Modern Physics",
          total: 82,
          grade: "A",
          points: 5,
          creditUnits: 4,
        },
      ],
      gpa: 4.69,
      totalCreditUnits: 13,
    },
    {
      semester: "2022/2023 Second",
      courses: [
        {
          code: "CSC201",
          name: "Programming Fundamentals",
          total: 85,
          grade: "A",
          points: 5,
          creditUnits: 3,
        },
        {
          code: "MTH201",
          name: "Calculus II",
          total: 78,
          grade: "B+",
          points: 4,
          creditUnits: 3,
        },
        {
          code: "PHY201",
          name: "Electricity and Magnetism",
          total: 72,
          grade: "B",
          points: 4,
          creditUnits: 4,
        },
      ],
      gpa: 4.3,
      totalCreditUnits: 10,
    },
  ]

  const academicSummary = {
    currentCGPA: 3.75,
    totalCreditUnits: 120,
    completedCourses: 35,
    currentSemesterGPA: 4.33,
    academicStanding: "Good Standing",
    expectedGraduation: "2024-06-30",
  }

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
      case "Pending":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Final":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Draft":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="My Grades" userRole={userRole} />

      <main className="p-6">
        {/* Academic Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current CGPA</p>
                  <p className="text-3xl font-bold text-green-600">{academicSummary.currentCGPA}</p>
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
                  <p className="text-3xl font-bold">{academicSummary.totalCreditUnits}</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current Semester GPA</p>
                  <p className="text-3xl font-bold text-purple-600">{academicSummary.currentSemesterGPA}</p>
                  <p className="text-xs text-muted-foreground">This semester</p>
                </div>
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Academic Standing</p>
                  <p className="text-lg font-bold text-green-600">{academicSummary.academicStanding}</p>
                  <p className="text-xs text-muted-foreground">Current status</p>
                </div>
                <Award className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="current" className="space-y-6">
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="current">Current Semester</TabsTrigger>
              <TabsTrigger value="previous">Previous Semesters</TabsTrigger>
              <TabsTrigger value="summary">Academic Summary</TabsTrigger>
            </TabsList>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Grades
            </Button>
          </div>

          <TabsContent value="current">
            <Card>
              <CardHeader>
                <CardTitle>Current Semester Grades</CardTitle>
                <CardDescription>2023/2024 Second Semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Course</TableHead>
                        <TableHead>CA1</TableHead>
                        <TableHead>CA2</TableHead>
                        <TableHead>Exam</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentGrades.map((grade) => (
                        <TableRow key={grade.code}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{grade.code}</div>
                              <div className="text-sm text-muted-foreground">{grade.name}</div>
                            </div>
                          </TableCell>
                          <TableCell>{grade.ca1}/20</TableCell>
                          <TableCell>{grade.ca2}/20</TableCell>
                          <TableCell>{grade.exam === "-" ? "Pending" : `${grade.exam}/60`}</TableCell>
                          <TableCell className="font-medium">{grade.total}/100</TableCell>
                          <TableCell>
                            <Badge className={getGradeColor(grade.grade)}>{grade.grade}</Badge>
                          </TableCell>
                          <TableCell>{grade.points}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(grade.status)}>{grade.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="mt-6 p-4 rounded-lg bg-blue-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Semester GPA</h4>
                      <p className="text-sm text-muted-foreground">Based on completed courses</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">{academicSummary.currentSemesterGPA}</p>
                      <p className="text-sm text-muted-foreground">Out of 5.0</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="previous">
            <div className="space-y-6">
              {previousGrades.map((semester) => (
                <Card key={semester.semester}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>{semester.semester}</CardTitle>
                        <CardDescription>
                          GPA: {semester.gpa} • {semester.totalCreditUnits} Credit Units
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead>Total Score</TableHead>
                            <TableHead>Grade</TableHead>
                            <TableHead>Points</TableHead>
                            <TableHead>Credit Units</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {semester.courses.map((course) => (
                            <TableRow key={course.code}>
                              <TableCell>
                                <div>
                                  <div className="font-medium">{course.code}</div>
                                  <div className="text-sm text-muted-foreground">{course.name}</div>
                                </div>
                              </TableCell>
                              <TableCell>{course.total}/100</TableCell>
                              <TableCell>
                                <Badge className={getGradeColor(course.grade)}>{course.grade}</Badge>
                              </TableCell>
                              <TableCell>{course.points}</TableCell>
                              <TableCell>{course.creditUnits}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="summary">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Progress</CardTitle>
                  <CardDescription>Your overall academic journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Degree Progress</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {academicSummary.totalCreditUnits} of 160 credit units completed
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-green-50">
                      <div className="text-2xl font-bold text-green-600">{academicSummary.currentCGPA}</div>
                      <div className="text-sm text-muted-foreground">Current CGPA</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-blue-50">
                      <div className="text-2xl font-bold text-blue-600">{academicSummary.completedCourses}</div>
                      <div className="text-sm text-muted-foreground">Courses Completed</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h5 className="font-medium mb-2">Key Milestones</h5>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm">Dean's List - 2023/2024 First</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">Academic Excellence Award</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Consistent GPA &gt; 3.5</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                  <CardDescription>Your grade performance breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">A Grades</span>
                        <span className="text-sm font-medium">18 courses (51%)</span>
                      </div>
                      <Progress value={51} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">B Grades</span>
                        <span className="text-sm font-medium">12 courses (34%)</span>
                      </div>
                      <Progress value={34} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">C Grades</span>
                        <span className="text-sm font-medium">5 courses (14%)</span>
                      </div>
                      <Progress value={14} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Below C</span>
                        <span className="text-sm font-medium">0 courses (0%)</span>
                      </div>
                      <Progress value={0} className="h-2" />
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-5 h-5 text-green-600" />
                      <h4 className="font-medium text-green-800">Excellent Performance</h4>
                    </div>
                    <p className="text-sm text-green-700">
                      You're maintaining excellent academic standards with a strong CGPA and consistent high grades.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
