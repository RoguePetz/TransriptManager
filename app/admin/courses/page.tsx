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
import { Textarea } from "@/components/ui/textarea"
import { Plus, Search, Edit, Trash2, BookOpen } from "lucide-react"

export default function CourseManagement() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [courses, setCourses] = useState([
    {
      id: 1,
      code: "CSC301",
      title: "Data Structures and Algorithms",
      description: "Introduction to fundamental data structures and algorithms",
      creditUnits: 3,
      level: "300",
      department: "Computer Science",
      semester: "Both",
      prerequisite: "CSC201",
      lecturer: "Dr. Smith",
      status: "Active",
    },
    {
      id: 2,
      code: "MTH201",
      title: "Linear Algebra",
      description: "Vector spaces, matrices, and linear transformations",
      creditUnits: 3,
      level: "200",
      department: "Mathematics",
      semester: "First",
      prerequisite: "MTH101",
      lecturer: "Prof. Johnson",
      status: "Active",
    },
    {
      id: 3,
      code: "PHY101",
      title: "General Physics I",
      description: "Mechanics, waves, and thermodynamics",
      creditUnits: 4,
      level: "100",
      department: "Physics",
      semester: "First",
      prerequisite: "None",
      lecturer: "Dr. Brown",
      status: "Active",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("")
  const [filterLevel, setFilterLevel] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newCourse, setNewCourse] = useState({
    code: "",
    title: "",
    description: "",
    creditUnits: "",
    level: "",
    department: "",
    semester: "",
    prerequisite: "",
    lecturer: "",
  })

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

  const filteredCourses = courses.filter((course) => {
    if (!course) return false

    const searchValue = searchTerm || ""
    const courseCode = course.code || ""
    const courseTitle = course.title || ""
    const courseLecturer = course.lecturer || ""
    const courseDepartment = course.department || ""
    const courseLevel = course.level || ""

    const matchesSearch =
      searchValue === "" ||
      courseCode.toLowerCase().includes(searchValue.toLowerCase()) ||
      courseTitle.toLowerCase().includes(searchValue.toLowerCase()) ||
      courseLecturer.toLowerCase().includes(searchValue.toLowerCase())

    const matchesDepartment = !filterDepartment || filterDepartment === "all" || courseDepartment === filterDepartment
    const matchesLevel = !filterLevel || filterLevel === "all" || courseLevel === filterLevel

    return matchesSearch && matchesDepartment && matchesLevel
  })

  const handleAddCourse = () => {
    const course = {
      ...newCourse,
      id: courses.length + 1,
      creditUnits: Number.parseInt(newCourse.creditUnits) || 0,
      status: "Active",
    }
    setCourses([...courses, course])
    setNewCourse({
      code: "",
      title: "",
      description: "",
      creditUnits: "",
      level: "",
      department: "",
      semester: "",
      prerequisite: "",
      lecturer: "",
    })
    setIsAddDialogOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Inactive":
        return "bg-red-100 text-red-800"
      case "Draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Course Management" userRole={userRole} />

      <main className="p-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Course Catalog</CardTitle>
                <CardDescription>Manage academic courses and curriculum</CardDescription>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Course
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Add New Course</DialogTitle>
                    <DialogDescription>Enter the course information to create a new course.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4 max-h-96 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="code">Course Code</Label>
                        <Input
                          id="code"
                          value={newCourse.code}
                          onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                          placeholder="e.g., CSC301"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="creditUnits">Credit Units</Label>
                        <Input
                          id="creditUnits"
                          type="number"
                          value={newCourse.creditUnits}
                          onChange={(e) => setNewCourse({ ...newCourse, creditUnits: e.target.value })}
                          placeholder="3"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="title">Course Title</Label>
                      <Input
                        id="title"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                        placeholder="Enter course title"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newCourse.description}
                        onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                        placeholder="Enter course description"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="department">Department</Label>
                        <Select
                          value={newCourse.department}
                          onValueChange={(value) => setNewCourse({ ...newCourse, department: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Computer Science">Computer Science</SelectItem>
                            <SelectItem value="Mathematics">Mathematics</SelectItem>
                            <SelectItem value="Physics">Physics</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Business">Business</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="level">Level</Label>
                        <Select
                          value={newCourse.level}
                          onValueChange={(value) => setNewCourse({ ...newCourse, level: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="100">100 Level</SelectItem>
                            <SelectItem value="200">200 Level</SelectItem>
                            <SelectItem value="300">300 Level</SelectItem>
                            <SelectItem value="400">400 Level</SelectItem>
                            <SelectItem value="500">500 Level</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="semester">Semester</Label>
                        <Select
                          value={newCourse.semester}
                          onValueChange={(value) => setNewCourse({ ...newCourse, semester: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select semester" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="First">First Semester</SelectItem>
                            <SelectItem value="Second">Second Semester</SelectItem>
                            <SelectItem value="Both">Both Semesters</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="prerequisite">Prerequisite</Label>
                        <Input
                          id="prerequisite"
                          value={newCourse.prerequisite}
                          onChange={(e) => setNewCourse({ ...newCourse, prerequisite: e.target.value })}
                          placeholder="e.g., CSC201 or None"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="lecturer">Assigned Lecturer</Label>
                      <Input
                        id="lecturer"
                        value={newCourse.lecturer}
                        onChange={(e) => setNewCourse({ ...newCourse, lecturer: e.target.value })}
                        placeholder="Enter lecturer name"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" onClick={handleAddCourse}>
                      Add Course
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value || "")}
                  className="pl-10"
                />
              </div>
              <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterLevel} onValueChange={setFilterLevel}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="100">100 Level</SelectItem>
                  <SelectItem value="200">200 Level</SelectItem>
                  <SelectItem value="300">300 Level</SelectItem>
                  <SelectItem value="400">400 Level</SelectItem>
                  <SelectItem value="500">500 Level</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Courses Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course Code</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Credit Units</TableHead>
                    <TableHead>Lecturer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCourses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">{course.code || ""}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{course.title || ""}</div>
                          <div className="text-sm text-muted-foreground">{course.description || ""}</div>
                        </div>
                      </TableCell>
                      <TableCell>{course.department || ""}</TableCell>
                      <TableCell>{course.level || ""}</TableCell>
                      <TableCell>{course.creditUnits || 0}</TableCell>
                      <TableCell>{course.lecturer || ""}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(course.status || "")}>{course.status || ""}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <BookOpen className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No courses found matching your criteria.</div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
