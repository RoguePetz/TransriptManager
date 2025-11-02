"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GraduationCap, Shield, User, Users, Wrench } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "",
  })
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Store user role in localStorage for demo purposes
    localStorage.setItem("userRole", credentials.role)
    localStorage.setItem("isAuthenticated", "true")

    // Redirect based on role
    switch (credentials.role) {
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
        router.push("/dashboard")
    }
  }

  const roleIcons = {
    admin: Shield,
    faculty: Users,
    student: User,
    registrar: GraduationCap,
    it: Wrench,
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl">Transcript Management System</CardTitle>
          <CardDescription>Sign in to access your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select
                value={credentials.role}
                onValueChange={(value) => setCredentials({ ...credentials, role: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Administrator
                    </div>
                  </SelectItem>
                  <SelectItem value="faculty">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Faculty/Academic Staff
                    </div>
                  </SelectItem>
                  <SelectItem value="student">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Student
                    </div>
                  </SelectItem>
                  <SelectItem value="registrar">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      Registrar/Records Officer
                    </div>
                  </SelectItem>
                  <SelectItem value="it">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      IT Support
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={!credentials.role}>
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
