"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Download, TrendingUp, Users, FileText, GraduationCap } from "lucide-react"

export default function ReportsAnalytics() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("current")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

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

  const academicStats = [
    {
      title: "Total Students",
      value: "2,847",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Graduates This Year",
      value: "456",
      change: "+8%",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Average CGPA",
      value: "3.45",
      change: "+0.12",
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      title: "Transcripts Issued",
      value: "1,234",
      change: "+15%",
      icon: FileText,
      color: "text-orange-600",
    },
  ]

  const departmentPerformance = [
    { department: "Computer Science", students: 456, avgCGPA: 3.75, graduates: 89 },
    { department: "Engineering", students: 398, avgCGPA: 3.52, graduates: 76 },
    { department: "Mathematics", students: 234, avgCGPA: 3.68, graduates: 45 },
    { department: "Business", students: 567, avgCGPA: 3.45, graduates: 112 },
    { department: "Arts", students: 189, avgCGPA: 3.38, graduates: 34 },
  ]

  const gradeDistribution = [
    { grade: "A", count: 1245, percentage: 45 },
    { grade: "B", count: 832, percentage: 30 },
    { grade: "C", count: 554, percentage: 20 },
    { grade: "D", count: 111, percentage: 4 },
    { grade: "F", count: 28, percentage: 1 },
  ]

  const transcriptRequests = [
    { month: "Jan", requests: 145, completed: 142 },
    { month: "Feb", requests: 167, completed: 165 },
    { month: "Mar", requests: 189, completed: 186 },
    { month: "Apr", requests: 156, completed: 154 },
    { month: "May", requests: 198, completed: 195 },
    { month: "Jun", requests: 234, completed: 230 },
  ]

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Reports & Analytics" userRole={userRole} />

      <main className="p-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Current Semester</SelectItem>
              <SelectItem value="last">Last Semester</SelectItem>
              <SelectItem value="year">Academic Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="Computer Science">Computer Science</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
              <SelectItem value="Arts">Arts</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {academicStats.map((stat) => {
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
                        from last period
                      </p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs defaultValue="academic" className="space-y-6">
          <TabsList>
            <TabsTrigger value="academic">Academic Performance</TabsTrigger>
            <TabsTrigger value="departments">Department Analysis</TabsTrigger>
            <TabsTrigger value="transcripts">Transcript Analytics</TabsTrigger>
            <TabsTrigger value="trends">Trends & Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="academic">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                  <CardDescription>Overall grade distribution across all courses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {gradeDistribution.map((grade) => (
                      <div key={grade.grade} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Grade {grade.grade}</span>
                          <span className="text-sm text-muted-foreground">
                            {grade.count} students ({grade.percentage}%)
                          </span>
                        </div>
                        <Progress value={grade.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Academic Standing</CardTitle>
                  <CardDescription>Student academic status breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 rounded-lg bg-green-50">
                      <span className="text-sm font-medium">Good Standing</span>
                      <span className="text-sm font-bold text-green-600">2,456 (86%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-yellow-50">
                      <span className="text-sm font-medium">Academic Probation</span>
                      <span className="text-sm font-bold text-yellow-600">234 (8%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-red-50">
                      <span className="text-sm font-medium">Academic Suspension</span>
                      <span className="text-sm font-bold text-red-600">67 (2%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-blue-50">
                      <span className="text-sm font-medium">Dean's List</span>
                      <span className="text-sm font-bold text-blue-600">90 (3%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="departments">
            <Card>
              <CardHeader>
                <CardTitle>Department Performance Analysis</CardTitle>
                <CardDescription>Comparative analysis across all departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {departmentPerformance.map((dept) => (
                    <div key={dept.department} className="p-4 rounded-lg border">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">{dept.department}</h4>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <span>{dept.students} students</span>
                          <span>Avg CGPA: {dept.avgCGPA}</span>
                          <span>{dept.graduates} graduates</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Enrollment</p>
                          <Progress value={(dept.students / 600) * 100} className="h-2 mt-1" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Performance</p>
                          <Progress value={(dept.avgCGPA / 5) * 100} className="h-2 mt-1" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Graduation Rate</p>
                          <Progress value={(dept.graduates / dept.students) * 100} className="h-2 mt-1" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transcripts">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transcript Request Trends</CardTitle>
                  <CardDescription>Monthly transcript request and completion rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transcriptRequests.map((month) => (
                      <div key={month.month} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{month.month}</span>
                          <span className="text-sm text-muted-foreground">
                            {month.completed}/{month.requests} ({Math.round((month.completed / month.requests) * 100)}%)
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <Progress value={(month.requests / 250) * 100} className="h-2" />
                          </div>
                          <div className="flex-1">
                            <Progress value={(month.completed / month.requests) * 100} className="h-2" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Request Types</CardTitle>
                  <CardDescription>Breakdown of transcript request types</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 rounded-lg bg-blue-50">
                      <span className="text-sm font-medium">Official Transcripts</span>
                      <span className="text-sm font-bold text-blue-600">756 (65%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-green-50">
                      <span className="text-sm font-medium">Unofficial Transcripts</span>
                      <span className="text-sm font-bold text-green-600">289 (25%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-purple-50">
                      <span className="text-sm font-medium">Degree Verification</span>
                      <span className="text-sm font-bold text-purple-600">87 (7%)</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-lg bg-orange-50">
                      <span className="text-sm font-medium">Course Verification</span>
                      <span className="text-sm font-bold text-orange-600">34 (3%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Trends</CardTitle>
                  <CardDescription>Student enrollment over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">2024</span>
                      <span className="text-sm font-medium text-green-600">+12%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">2023</span>
                      <span className="text-sm font-medium text-green-600">+8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">2022</span>
                      <span className="text-sm font-medium text-green-600">+15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">2021</span>
                      <span className="text-sm font-medium text-red-600">-3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Trends</CardTitle>
                  <CardDescription>Academic performance over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average CGPA</span>
                      <span className="text-sm font-medium text-green-600">3.45 ↑</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pass Rate</span>
                      <span className="text-sm font-medium text-green-600">94.5% ↑</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Graduation Rate</span>
                      <span className="text-sm font-medium text-green-600">87.2% ↑</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Dropout Rate</span>
                      <span className="text-sm font-medium text-green-600">2.1% ↓</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Usage</CardTitle>
                  <CardDescription>TMS system utilization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Daily Active Users</span>
                      <span className="text-sm font-medium">1,247</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Transcript Requests/Day</span>
                      <span className="text-sm font-medium">45</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">System Uptime</span>
                      <span className="text-sm font-medium text-green-600">99.9%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Response Time</span>
                      <span className="text-sm font-medium text-green-600\"> 2s</span>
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
