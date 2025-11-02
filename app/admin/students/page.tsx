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
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"

export default function StudentManagement() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [students, setStudents] = useState([
    {
      id: "STU001",
      name: "John Doe",
      email: "john.doe@university.edu",
      department: "Computer Science",
      program: "Bachelor of Science",
      session: "2020/2024",
      status: "Active",
      cgpa: 3.75,
      level: "400",
    },
    {
      id: "STU002",
      name: "Jane Smith",
      email: "jane.smith@university.edu",
      department: "Mathematics",
      program: "Bachelor of Science",
      session: "2019/2023",
      status: "Graduated",
      cgpa: 3.92,
      level: "Graduate",
    },
    {
      id: "STU003",
      name: "Mike Johnson",
      email: "mike.johnson@university.edu",
      department: "Engineering",
      program: "Bachelor of Engineering",
      session: "2021/2025",
      status: "Active",
      cgpa: 3.45,
      level: "300",
    },
  ])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("")
  const [filterStatus, setFilterStatus] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    department: "",
    program: "",
    session: "",
    level: "",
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

  const filteredStudents = students.filter((student) => {
    if (!student) return false

    const searchValue = searchTerm || ""
    const studentName = student.name || ""
    const studentId = student.id || ""
    const studentEmail = student.email || ""
    const studentDepartment = student.department || ""
    const studentStatus = student.status || ""

    const matchesSearch =
      searchValue === "" ||
      studentName.toLowerCase().includes(searchValue.toLowerCase()) ||
      studentId.toLowerCase().includes(searchValue.toLowerCase()) ||
      studentEmail.toLowerCase().includes(searchValue.toLowerCase())

    const matchesDepartment = !filterDepartment || filterDepartment === "all" || studentDepartment === filterDepartment
    const matchesStatus = !filterStatus || filterStatus === "all" || studentStatus === filterStatus

    return matchesSearch && matchesDepartment && matchesStatus
  })

  const handleAddStudent = () => {
    const studentId = `STU${String(students.length + 1).padStart(3, "0")}`
    const student = {
      ...newStudent,
      id: studentId,
      status: "Active",
      cgpa: 0.0,
    }
    setStudents([...students, student])
    setNewStudent({
      name: "",
      email: "",
      department: "",
      program: "",
      session: "",
      level: "",
    })
    setIsAddDialogOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Graduated":
        return "bg-blue-100 text-blue-800"
      case "Deferred":
        return "bg-yellow-100 text-yellow-800"
      case "Suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Student Management" userRole={userRole} />

      <main className="p-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Student Records</CardTitle>
                <CardDescription>Manage student information and academic records</CardDescription>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Student
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Add New Student</DialogTitle>
                    <DialogDescription>Enter the student's information to create a new record.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={newStudent.name}
                        onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newStudent.email}
                        onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                        placeholder="Enter email address"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="department">Department</Label>
                      <Select
                        value={newStudent.department}
                        onValueChange={(value) => setNewStudent({ ...newStudent, department: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Mathematics">Mathematics</SelectItem>
                          <SelectItem value="Engineering">Engineering</SelectItem>
                          <SelectItem value="Business">Business</SelectItem>
                          <SelectItem value="Arts">Arts</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="program">Program</Label>
                      <Select
                        value={newStudent.program}
                        onValueChange={(value) => setNewStudent({ ...newStudent, program: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select program" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bachelor of Science">Bachelor of Science</SelectItem>
                          <SelectItem value="Bachelor of Engineering">Bachelor of Engineering</SelectItem>
                          <SelectItem value="Bachelor of Arts">Bachelor of Arts</SelectItem>
                          <SelectItem value="Master of Science">Master of Science</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="session">Session</Label>
                      <Input
                        id="session"
                        value={newStudent.session}
                        onChange={(e) => setNewStudent({ ...newStudent, session: e.target.value })}
                        placeholder="e.g., 2023/2027"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="level">Level</Label>
                      <Select
                        value={newStudent.level}
                        onValueChange={(value) => setNewStudent({ ...newStudent, level: value })}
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
                  <DialogFooter>
                    <Button type="submit" onClick={handleAddStudent}>
                      Add Student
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
                  placeholder="Search students..."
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
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="Arts">Arts</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Graduated">Graduated</SelectItem>
                  <SelectItem value="Deferred">Deferred</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Students Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>CGPA</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.id || ""}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{student.name || ""}</div>
                          <div className="text-sm text-muted-foreground">{student.email || ""}</div>
                        </div>
                      </TableCell>
                      <TableCell>{student.department || ""}</TableCell>
                      <TableCell>{student.program || ""}</TableCell>
                      <TableCell>{student.level || ""}</TableCell>
                      <TableCell>{student.cgpa ? student.cgpa.toFixed(2) : "0.00"}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(student.status || "")}>{student.status || ""}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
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

            {filteredStudents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">No students found matching your criteria.</div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
