"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { User, MapPin, Calendar, BookOpen, Edit, Save, X } from "lucide-react"

export default function StudentProfile() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [studentData, setStudentData] = useState({
    personalInfo: {
      studentId: "STU001",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@university.edu",
      phone: "+1 (555) 123-4567",
      dateOfBirth: "1999-05-15",
      gender: "Male",
      nationality: "American",
      address: "123 University Ave, College Town, ST 12345",
      emergencyContact: {
        name: "Jane Doe",
        relationship: "Mother",
        phone: "+1 (555) 987-6543",
      },
    },
    academicInfo: {
      program: "Bachelor of Science in Computer Science",
      department: "Computer Science",
      faculty: "Faculty of Science",
      level: "400",
      session: "2020/2024",
      admissionDate: "2020-09-01",
      expectedGraduation: "2024-06-30",
      currentSemester: "2023/2024 Second",
      cgpa: 3.75,
      totalCreditUnits: 120,
      status: "Active",
    },
    documents: [
      { name: "Admission Letter", status: "Verified", date: "2020-08-15" },
      { name: "O'Level Certificate", status: "Verified", date: "2020-08-20" },
      { name: "Birth Certificate", status: "Verified", date: "2020-08-20" },
      { name: "Passport Photograph", status: "Verified", date: "2020-08-20" },
    ],
  })

  const [editData, setEditData] = useState(studentData.personalInfo)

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

  const handleEdit = () => {
    setIsEditing(true)
    setEditData(studentData.personalInfo)
  }

  const handleSave = () => {
    setStudentData({
      ...studentData,
      personalInfo: editData,
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(studentData.personalInfo)
    setIsEditing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Verified":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Inactive":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="My Profile" userRole={userRole} />

      <main className="p-6">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList>
              <TabsTrigger value="personal">Personal Information</TabsTrigger>
              <TabsTrigger value="academic">Academic Information</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Personal Information</CardTitle>
                      <CardDescription>Manage your personal details and contact information</CardDescription>
                    </div>
                    {!isEditing ? (
                      <Button onClick={handleEdit}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button onClick={handleSave}>
                          <Save className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button variant="outline" onClick={handleCancel}>
                          <X className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={isEditing ? editData.firstName : studentData.personalInfo.firstName}
                          onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={isEditing ? editData.lastName : studentData.personalInfo.lastName}
                          onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={isEditing ? editData.email : studentData.personalInfo.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={isEditing ? editData.phone : studentData.personalInfo.phone}
                          onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={isEditing ? editData.dateOfBirth : studentData.personalInfo.dateOfBirth}
                          onChange={(e) => setEditData({ ...editData, dateOfBirth: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={isEditing ? editData.gender : studentData.personalInfo.gender}
                          onValueChange={(value) => setEditData({ ...editData, gender: value })}
                          disabled={!isEditing}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="nationality">Nationality</Label>
                        <Input
                          id="nationality"
                          value={isEditing ? editData.nationality : studentData.personalInfo.nationality}
                          onChange={(e) => setEditData({ ...editData, nationality: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="address">Address</Label>
                        <Textarea
                          id="address"
                          value={isEditing ? editData.address : studentData.personalInfo.address}
                          onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-medium mb-4">Emergency Contact</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="emergencyName">Name</Label>
                        <Input
                          id="emergencyName"
                          value={
                            isEditing ? editData.emergencyContact.name : studentData.personalInfo.emergencyContact.name
                          }
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              emergencyContact: { ...editData.emergencyContact, name: e.target.value },
                            })
                          }
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="emergencyRelationship">Relationship</Label>
                        <Input
                          id="emergencyRelationship"
                          value={
                            isEditing
                              ? editData.emergencyContact.relationship
                              : studentData.personalInfo.emergencyContact.relationship
                          }
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              emergencyContact: { ...editData.emergencyContact, relationship: e.target.value },
                            })
                          }
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="emergencyPhone">Phone</Label>
                        <Input
                          id="emergencyPhone"
                          value={
                            isEditing
                              ? editData.emergencyContact.phone
                              : studentData.personalInfo.emergencyContact.phone
                          }
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              emergencyContact: { ...editData.emergencyContact, phone: e.target.value },
                            })
                          }
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="academic">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Information</CardTitle>
                  <CardDescription>Your academic program and enrollment details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50">
                        <User className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium">Student ID</p>
                          <p className="text-sm text-muted-foreground">
                            {studentData.academicInfo.studentId || studentData.personalInfo.studentId}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50">
                        <BookOpen className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm font-medium">Program</p>
                          <p className="text-sm text-muted-foreground">{studentData.academicInfo.program}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50">
                        <MapPin className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-sm font-medium">Department</p>
                          <p className="text-sm text-muted-foreground">{studentData.academicInfo.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-orange-50">
                        <Calendar className="w-5 h-5 text-orange-600" />
                        <div>
                          <p className="text-sm font-medium">Session</p>
                          <p className="text-sm text-muted-foreground">{studentData.academicInfo.session}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 rounded-lg border">
                        <h4 className="font-medium mb-3">Academic Progress</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Current Level</span>
                            <Badge variant="outline">{studentData.academicInfo.level}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">CGPA</span>
                            <span className="text-sm font-medium text-green-600">{studentData.academicInfo.cgpa}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Credit Units</span>
                            <span className="text-sm font-medium">{studentData.academicInfo.totalCreditUnits}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Status</span>
                            <Badge className={getStatusColor(studentData.academicInfo.status)}>
                              {studentData.academicInfo.status}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg border">
                        <h4 className="font-medium mb-3">Important Dates</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Admission Date</span>
                            <span className="text-sm text-muted-foreground">
                              {studentData.academicInfo.admissionDate}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Expected Graduation</span>
                            <span className="text-sm text-muted-foreground">
                              {studentData.academicInfo.expectedGraduation}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Current Semester</span>
                            <span className="text-sm text-muted-foreground">
                              {studentData.academicInfo.currentSemester}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents">
              <Card>
                <CardHeader>
                  <CardTitle>Documents</CardTitle>
                  <CardDescription>Your uploaded documents and verification status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {studentData.documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                          <h4 className="font-medium">{doc.name}</h4>
                          <p className="text-sm text-muted-foreground">Uploaded: {doc.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-lg border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <h4 className="font-medium mb-2">Upload Additional Documents</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Upload any additional documents required by your department
                      </p>
                      <Button variant="outline">Choose Files</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences and security</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-4">Notification Preferences</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Email Notifications</p>
                            <p className="text-xs text-muted-foreground">Receive updates via email</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Enabled
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">SMS Notifications</p>
                            <p className="text-xs text-muted-foreground">Receive updates via SMS</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Disabled
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Grade Alerts</p>
                            <p className="text-xs text-muted-foreground">Get notified when grades are posted</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Enabled
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t">
                      <h4 className="font-medium mb-4">Security</h4>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                          Change Password
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          Enable Two-Factor Authentication
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          Download Account Data
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
