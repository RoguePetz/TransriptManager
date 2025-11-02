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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Upload, Download } from "lucide-react"

export default function GradeManagement() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [grades, setGrades] = useState([
    {
      id: 1,
      studentId: "STU001",
      studentName: "John Doe",
      courseCode: "CSC301",
      courseName: "Data Structures",
      semester: "2023/2024 First",
      ca1: 18,
      ca2: 20,
      exam: 65,
      total: 103,
      grade: "A",
      points: 5,
      creditUnits: 3,
      status: "Approved",
    },
    {
      id: 2,
      studentId: "STU002",
      studentName: "Jane Smith",
      courseCode: "MTH201",
      courseName: "Linear Algebra",
      semester: "2023/2024 First",
      ca1: 15,
      ca2: 18,
      exam: 58,
      total: 91,
      grade: "B+",
      points: 4,
      creditUnits: 3,
      status: "Pending",
    },
  ])

  const [courses, setCourses] = useState([
    { code: "CSC301", name: "Data Structures", creditUnits: 3 },
    { code: "MTH201", name: "Linear Algebra", creditUnits: 3 },
    { code: "PHY101", name: "General Physics", creditUnits: 4 },
    { code: "ENG201", name: "Technical Writing", creditUnits: 2 },
  ])

  const [newGrade, setNewGrade] = useState({
    studentId: "",
    courseCode: "",
    semester: "",
    ca1: "",
    ca2: "",
    exam: "",
  })

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "admin") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  if (!userRole) return null

  const calculateGrade = (total: number) => {
    if (total >= 70) return { grade: "A", points: 5 }
    if (total >= 60) return { grade: "B", points: 4 }
    if (total >= 50) return { grade: "C", points: 3 }
    if (total >= 45) return { grade: "D", points: 2 }
    if (total >= 40) return { grade: "E", points: 1 }
    return { grade: "F", points: 0 }
  }

  const handleAddGrade = () => {
    const ca1 = Number.parseInt(newGrade.ca1) || 0
    const ca2 = Number.parseInt(newGrade.ca2) || 0
    const exam = Number.parseInt(newGrade.exam) || 0
    const total = ca1 + ca2 + exam
    const { grade, points } = calculateGrade(total)

    const course = courses.find((c) => c.code === newGrade.courseCode)

    const gradeRecord = {
      id: grades.length + 1,
      studentId: newGrade.studentId,
      studentName: "Student Name", // In real app, fetch from student ID
      courseCode: newGrade.courseCode,
      courseName: course?.name || "",
      semester: newGrade.semester,
      ca1,
      ca2,
      exam,
      total,
      grade,
      points,
      creditUnits: course?.creditUnits || 0,
      status: "Pending",
    }

    setGrades([...grades, gradeRecord])
    setNewGrade({
      studentId: "",
      courseCode: "",
      semester: "",
      ca1: "",
      ca2: "",
      exam: "",
    })
    setIsAddDialogOpen(false)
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
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Grade Management" userRole={userRole} />
      <main className="p-6">
        <Tabs defaultValue="grades" className="space-y-6">
          <TabsList>
            <TabsTrigger value="grades">Grade Records</TabsTrigger>
            <TabsTrigger value="bulk">Bulk Upload</TabsTrigger>
            <TabsTrigger value="analytics">Grade Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="grades">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Grade Records</CardTitle>
                    <CardDescription>Manage student grades and academic performance</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Grade
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Add New Grade</DialogTitle>
                          <DialogDescription>Enter the grade information for a student.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="studentId">Student ID</Label>
                            <Input
                              id="studentId"
                              value={newGrade.studentId}
                              onChange={(e) => setNewGrade({ ...newGrade, studentId: e.target.value })}
                              placeholder="Enter student ID"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="courseCode">Course</Label>
                            <Select
                              value={newGrade.courseCode}
                              onValueChange={(value) => setNewGrade({ ...newGrade, courseCode: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select course" />
                              </SelectTrigger>
                              <SelectContent>
                                {courses.map((course) => (
                                  <SelectItem key={course.code} value={course.code}>
                                    {course.code} - {course.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="semester">Semester</Label>
                            <Select
                              value={newGrade.semester}
                              onValueChange={(value) => setNewGrade({ ...newGrade, semester: value })}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select semester" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="2023/2024 First">2023/2024 First</SelectItem>
                                <SelectItem value="2023/2024 Second">2023/2024 Second</SelectItem>
                                <SelectItem value="2024/2025 First">2024/2025 First</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <Label htmlFor="ca1">CA1 (20)</Label>
                              <Input
                                id="ca1"
                                type="number"
                                max="20"
                                value={newGrade.ca1}
                                onChange={(e) => setNewGrade({ ...newGrade, ca1: e.target.value })}
                                placeholder="0"
                              />
                            </div>
                            <div>
                              <Label htmlFor="ca2">CA2 (20)</Label>
                              <Input
                                id="ca2"
                                type="number"
                                max="20"
                                value={newGrade.ca2}
                                onChange={(e) => setNewGrade({ ...newGrade, ca2: e.target.value })}
                                placeholder="0"
                              />
                            </div>
                            <div>
                              <Label htmlFor="exam">Exam (60)</Label>
                              <Input
                                id="exam"
                                type="number"
                                max="60"
                                value={newGrade.exam}
                                onChange={(e) => setNewGrade({ ...newGrade, exam: e.target.value })}
                                placeholder="0"
                              />
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Total:{" "}
                            {(Number.parseInt(newGrade.ca1) || 0) +
                              (Number.parseInt(newGrade.ca2) || 0) +
                              (Number.parseInt(newGrade.exam) || 0)}
                            /100
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit" onClick={handleAddGrade}>
                            Add Grade
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Semester</TableHead>
                        <TableHead>CA1</TableHead>
                        <TableHead>CA2</TableHead>
                        <TableHead>Exam</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {grades.map((grade) => (
                        <TableRow key={grade.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{grade.studentName}</div>
                              <div className="text-sm text-muted-foreground">{grade.studentId}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{grade.courseCode}</div>
                              <div className="text-sm text-muted-foreground">{grade.courseName}</div>
                            </div>
                          </TableCell>
                          <TableCell>{grade.semester}</TableCell>
                          <TableCell>{grade.ca1}/20</TableCell>
                          <TableCell>{grade.ca2}/20</TableCell>
                          <TableCell>{grade.exam}/60</TableCell>
                          <TableCell className="font-medium">{grade.total}/100</TableCell>
                          <TableCell>
                            <Badge className={getGradeColor(grade.grade)}>{grade.grade}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(grade.status)}>{grade.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bulk">
            <Card>
              <CardHeader>
                <CardTitle>Bulk Grade Upload</CardTitle>
                <CardDescription>Upload grades in bulk using CSV or Excel files</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Upload Grade File</h3>
                  <p className="text-muted-foreground mb-4">
                    Drag and drop your CSV or Excel file here, or click to browse
                  </p>
                  <Button>
                    <Upload className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">CSV Template</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Download the CSV template to ensure proper formatting
                      </p>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download Template
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Upload Guidelines</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Include Student ID, Course Code, CA1, CA2, Exam scores</li>
                        <li>• Maximum file size: 10MB</li>
                        <li>• Supported formats: CSV, XLSX</li>
                        <li>• Ensure all required fields are filled</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">A Grade</span>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">B Grade</span>
                      <span className="text-sm font-medium">30%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">C Grade</span>
                      <span className="text-sm font-medium">20%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">D Grade</span>
                      <span className="text-sm font-medium">4%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">F Grade</span>
                      <span className="text-sm font-medium">1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Average CGPA by Department</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Computer Science</span>
                      <span className="text-sm font-medium">3.75</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Mathematics</span>
                      <span className="text-sm font-medium">3.68</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Engineering</span>
                      <span className="text-sm font-medium">3.52</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Business</span>
                      <span className="text-sm font-medium">3.45</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Performance Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">This Semester</span>
                      <span className="text-sm font-medium text-green-600">↑ 3.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pass Rate</span>
                      <span className="text-sm font-medium">94.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Honor Students</span>
                      <span className="text-sm font-medium">156</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">At Risk Students</span>
                      <span className="text-sm font-medium text-red-600">23</span>
                    </div>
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
