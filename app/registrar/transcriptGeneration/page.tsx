"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Download, FileText, User, Calendar, BookOpen, Building, Mail, Phone, MapPin, CheckCircle } from "lucide-react"

interface Student {
  id: string
  name: string
  studentId: string
  email: string
  phone: string
  program: string
  department: string
  enrollmentDate: string
  graduationDate: string
  gpa: number
  creditsCompleted: number
  status: "active" | "graduated" | "inactive"
}

interface Course {
  code: string
  name: string
  credits: number
  grade: string
  semester: string
  year: number
}

interface TranscriptRequest {
  studentId: string
  type: "official" | "unofficial"
  includeGrades: boolean
  purpose: string
  deliveryMethod: "download" | "email"
  recipientEmail?: string
}

const mockStudents: Student[] = [
  {
    id: "1",
    name: "John Doe",
    studentId: "STU001",
    email: "john.doe@university.edu",
    phone: "+1 (555) 123-4567",
    program: "Bachelor of Science in Computer Science",
    department: "Computer Science",
    enrollmentDate: "2020-09-01",
    graduationDate: "2024-05-15",
    gpa: 3.8,
    creditsCompleted: 120,
    status: "active"
  },
  {
    id: "2",
    name: "Jane Smith",
    studentId: "STU002",
    email: "jane.smith@university.edu",
    phone: "+1 (555) 987-6543",
    program: "Bachelor of Arts in Mathematics",
    department: "Mathematics",
    enrollmentDate: "2019-09-01",
    graduationDate: "2023-05-15",
    gpa: 3.9,
    creditsCompleted: 128,
    status: "graduated"
  },
  {
    id: "3",
    name: "Mike Johnson",
    studentId: "STU003",
    email: "mike.johnson@university.edu",
    phone: "+1 (555) 456-7890",
    program: "Bachelor of Engineering",
    department: "Engineering",
    enrollmentDate: "2021-09-01",
    graduationDate: "2025-05-15",
    gpa: 3.6,
    creditsCompleted: 75,
    status: "active"
  }
]

const mockCourses: Course[] = [
  { code: "CS101", name: "Introduction to Programming", credits: 3, grade: "A", semester: "Fall", year: 2020 },
  { code: "MATH201", name: "Calculus I", credits: 4, grade: "A-", semester: "Fall", year: 2020 },
  { code: "CS201", name: "Data Structures", credits: 3, grade: "A", semester: "Spring", year: 2021 },
  { code: "PHY101", name: "Physics I", credits: 4, grade: "B+", semester: "Spring", year: 2021 },
  { code: "CS301", name: "Algorithms", credits: 3, grade: "A", semester: "Fall", year: 2021 },
  { code: "MATH202", name: "Calculus II", credits: 4, grade: "A", semester: "Fall", year: 2021 },
  { code: "CS401", name: "Machine Learning", credits: 3, grade: "A-", semester: "Spring", year: 2022 },
  { code: "CS450", name: "Database Systems", credits: 3, grade: "A", semester: "Spring", year: 2022 }
]

export default function TranscriptsGeneration() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [transcriptRequest, setTranscriptRequest] = useState<TranscriptRequest>({
    studentId: "",
    type: "official",
    includeGrades: true,
    purpose: "",
    deliveryMethod: "download"
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [isGenerated, setIsGenerated] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "registrar") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleStudentSelect = (student: Student) => {
    setSelectedStudent(student)
    setTranscriptRequest(prev => ({
      ...prev,
      studentId: student.id
    }))
  }

  const handleGenerateTranscript = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)
    
    // Simulate generation process
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          setIsGenerated(true)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleDownloadTranscript = () => {
    // Simulate download
    alert("Transcript downloaded successfully!")
    setIsGenerated(false)
    setSelectedStudent(null)
    setTranscriptRequest({
      studentId: "",
      type: "official",
      includeGrades: true,
      purpose: "",
      deliveryMethod: "download"
    })
  }

  const handleSendTranscript = () => {
    // Simulate email sending
    alert(`Transcript sent to ${transcriptRequest.recipientEmail} successfully!`)
    setIsGenerated(false)
    setSelectedStudent(null)
    setTranscriptRequest({
      studentId: "",
      type: "official",
      includeGrades: true,
      purpose: "",
      deliveryMethod: "download"
    })
  }

  if (!userRole) return null

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Transcript Generation" userRole={userRole} />

      <main className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Transcript Generation</h1>
          <p className="text-gray-600">Generate official and unofficial student transcripts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student Search Section */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Find Student</CardTitle>
                <CardDescription>Search for student by name, ID, or email</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedStudent?.id === student.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 bg-white'
                      }`}
                      onClick={() => handleStudentSelect(student)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold text-gray-900">{student.name}</h3>
                          <p className="text-sm text-gray-600">{student.studentId}</p>
                          <p className="text-sm text-gray-600">{student.program}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={student.status === "active" ? "default" : "secondary"}>
                              {student.status}
                            </Badge>
                            <span className="text-sm text-gray-500">GPA: {student.gpa}</span>
                          </div>
                        </div>
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Generation Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Generated Today</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">This Month</span>
                  <span className="font-semibold">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="font-semibold text-green-600">98.2%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transcript Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {selectedStudent ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Student Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{selectedStudent.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{selectedStudent.studentId}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{selectedStudent.department}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{selectedStudent.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{selectedStudent.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">GPA: {selectedStudent.gpa}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Transcript Configuration</CardTitle>
                    <CardDescription>Configure transcript options and delivery method</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="type">Transcript Type</Label>
                        <Select
                          value={transcriptRequest.type}
                          onValueChange={(value: "official" | "unofficial") => 
                            setTranscriptRequest(prev => ({ ...prev, type: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="official">Official Transcript</SelectItem>
                            <SelectItem value="unofficial">Unofficial Transcript</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="delivery">Delivery Method</Label>
                        <Select
                          value={transcriptRequest.deliveryMethod}
                          onValueChange={(value: "download" | "email") => 
                            setTranscriptRequest(prev => ({ ...prev, deliveryMethod: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="download">Download PDF</SelectItem>
                            <SelectItem value="email">Send via Email</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {transcriptRequest.deliveryMethod === "email" && (
                      <div className="space-y-2">
                        <Label htmlFor="recipientEmail">Recipient Email</Label>
                        <Input
                          id="recipientEmail"
                          type="email"
                          placeholder="Enter recipient email address"
                          value={transcriptRequest.recipientEmail || ""}
                          onChange={(e) => setTranscriptRequest(prev => ({ 
                            ...prev, 
                            recipientEmail: e.target.value 
                          }))}
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="purpose">Purpose of Transcript</Label>
                      <Input
                        id="purpose"
                        placeholder="e.g., Graduate School Application, Employment, etc."
                        value={transcriptRequest.purpose}
                        onChange={(e) => setTranscriptRequest(prev => ({ 
                          ...prev, 
                          purpose: e.target.value 
                        }))}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="includeGrades"
                        checked={transcriptRequest.includeGrades}
                        onCheckedChange={(checked) => 
                          setTranscriptRequest(prev => ({ 
                            ...prev, 
                            includeGrades: checked as boolean 
                          }))
                        }
                      />
                      <Label htmlFor="includeGrades" className="text-sm font-medium leading-none">
                        Include detailed grades and course information
                      </Label>
                    </div>

                    {isGenerating && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Generating transcript...</span>
                          <span>{generationProgress}%</span>
                        </div>
                        <Progress value={generationProgress} className="h-2" />
                      </div>
                    )}

                    {isGenerated ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center gap-2 text-green-800">
                            <CheckCircle className="h-5 w-5" />
                            <span className="font-medium">Transcript generated successfully!</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          {transcriptRequest.deliveryMethod === "download" ? (
                            <Button onClick={handleDownloadTranscript} className="flex-1">
                              <Download className="h-4 w-4 mr-2" />
                              Download Transcript
                            </Button>
                          ) : (
                            <Button onClick={handleSendTranscript} className="flex-1">
                              <Mail className="h-4 w-4 mr-2" />
                              Send Transcript
                            </Button>
                          )}
                          <Button variant="outline" onClick={() => setIsGenerated(false)}>
                            Generate Another
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button 
                        onClick={handleGenerateTranscript}
                        disabled={isGenerating || !transcriptRequest.purpose}
                        className="w-full"
                        size="lg"
                      >
                        <FileText className="h-5 w-5 mr-2" />
                        {isGenerating ? "Generating..." : "Generate Transcript"}
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {/* Course History Preview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Course History Preview</CardTitle>
                    <CardDescription>Academic record for {selectedStudent.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockCourses.map((course, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">{course.code} - {course.name}</h4>
                            <p className="text-sm text-gray-600">
                              {course.semester} {course.year} • {course.credits} credits
                            </p>
                          </div>
                          <Badge variant="secondary" className="font-mono">
                            {course.grade}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Student Selected</h3>
                  <p className="text-gray-600 mb-6">
                    Search and select a student to generate their transcript
                  </p>
                  <div className="flex justify-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4" />
                    <span>Select a student from the list to begin</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}