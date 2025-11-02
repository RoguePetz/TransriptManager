"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, FileText, BarChart3, Shield } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    // Only run on client side
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("isAuthenticated")
      const userRole = localStorage.getItem("userRole")

      if (isAuth === "true" && userRole) {
        switch (userRole) {
          case "admin":
            router.push("/admin/dashboard")
            break
          case "faculty":
            router.push("/faculty/dashboard")
            break
          case "student":
            router.push("/student/dashboard")
            break
          case "registrar":
            router.push("/registrar/dashboard")
            break
          case "it":
            router.push("/it/dashboard")
            break
          default:
            router.push("/login")
        }
      }
    }
  }, [router])

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const features = [
    {
      icon: Users,
      title: "Student Management",
      description: "Comprehensive student record management and tracking",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: FileText,
      title: "Transcript Generation",
      description: "Automated transcript creation and verification",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reports",
      description: "Detailed academic performance analytics",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and data protection",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">TMS</h1>
                <p className="text-xs text-gray-500">Transcript Management System</p>
              </div>
            </div>
            <Button onClick={() => router.push("/login")}>Sign In</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transcript Management
            <span className="block text-blue-600">Made Simple</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your academic record management with our comprehensive transcript management system. Designed for
            educational institutions to efficiently handle student records, grades, and transcript generation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" onClick={() => router.push("/login")}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3" onClick={() => router.push("/login")}>
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div
                    className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Role-based Access Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Role-Based Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center p-6 rounded-lg bg-blue-50">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Administrator</h3>
              <p className="text-sm text-gray-600">Full system access and user management</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-green-50">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Faculty</h3>
              <p className="text-sm text-gray-600">Grade entry and student performance tracking</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-purple-50">
              <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Student</h3>
              <p className="text-sm text-gray-600">View grades and request transcripts</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-orange-50">
              <FileText className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Registrar</h3>
              <p className="text-sm text-gray-600">Transcript generation and approval</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-red-50">
              <BarChart3 className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">IT Support</h3>
              <p className="text-sm text-gray-600">System maintenance and monitoring</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of educational institutions using our transcript management system.
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-3" onClick={() => router.push("/login")}>
            Sign In Now
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6" />
                <span className="font-bold">TMS</span>
              </div>
              <p className="text-gray-400">
                Comprehensive transcript management solution for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Student Management</li>
                <li>Grade Tracking</li>
                <li>Transcript Generation</li>
                <li>Analytics & Reports</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">User Roles</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Administrator</li>
                <li>Faculty</li>
                <li>Student</li>
                <li>Registrar</li>
                <li>IT Support</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Contact Support</li>
                <li>System Status</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Transcript Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
