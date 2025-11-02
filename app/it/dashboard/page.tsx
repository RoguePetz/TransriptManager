"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Server, Shield, Database, Activity, AlertTriangle, CheckCircle, HardDrive, Wifi, Users } from "lucide-react"

export default function ITDashboard() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "it") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  if (!userRole) return null

  const systemStats = [
    {
      title: "Server Uptime",
      value: "99.9%",
      change: "+0.1%",
      icon: Server,
      color: "text-green-600",
    },
    {
      title: "Active Users",
      value: "1,247",
      change: "+23",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Security Alerts",
      value: "3",
      change: "-2",
      icon: Shield,
      color: "text-orange-600",
    },
    {
      title: "System Load",
      value: "67%",
      change: "+5%",
      icon: Activity,
      color: "text-purple-600",
    },
  ]

  const systemHealth = [
    {
      component: "Web Server",
      status: "Healthy",
      uptime: "99.9%",
      lastCheck: "2 minutes ago",
    },
    {
      component: "Database Server",
      status: "Healthy",
      uptime: "99.8%",
      lastCheck: "1 minute ago",
    },
    {
      component: "File Storage",
      status: "Warning",
      uptime: "98.5%",
      lastCheck: "5 minutes ago",
    },
    {
      component: "Backup System",
      status: "Healthy",
      uptime: "100%",
      lastCheck: "10 minutes ago",
    },
  ]

  const securityAlerts = [
    {
      id: 1,
      type: "Failed Login Attempts",
      severity: "Medium",
      count: 15,
      time: "10 minutes ago",
      source: "Multiple IPs",
    },
    {
      id: 2,
      type: "Unusual Database Query",
      severity: "Low",
      count: 1,
      time: "1 hour ago",
      source: "Admin Panel",
    },
    {
      id: 3,
      type: "High CPU Usage",
      severity: "High",
      count: 1,
      time: "2 hours ago",
      source: "Server-01",
    },
  ]

  const recentActivities = [
    {
      id: 1,
      action: "Database backup completed successfully",
      time: "30 minutes ago",
      status: "success",
    },
    {
      id: 2,
      action: "Security patch applied to web server",
      time: "2 hours ago",
      status: "success",
    },
    {
      id: 3,
      action: "User account locked due to suspicious activity",
      time: "4 hours ago",
      status: "warning",
    },
    {
      id: 4,
      action: "System maintenance completed",
      time: "6 hours ago",
      status: "success",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Healthy":
        return "bg-green-100 text-green-800"
      case "Warning":
        return "bg-yellow-100 text-yellow-800"
      case "Critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="IT Dashboard" userRole={userRole} />
      <main className="p-6">
        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {systemStats.map((stat) => {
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
                        from last hour
                      </p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle>System Health</CardTitle>
              <CardDescription>Current status of system components</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemHealth.map((system, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center gap-3">
                      {system.status === "Healthy" ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      )}
                      <div>
                        <h4 className="font-medium">{system.component}</h4>
                        <p className="text-xs text-muted-foreground">
                          Uptime: {system.uptime} • Last check: {system.lastCheck}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(system.status)}>{system.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Security Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Security Alerts</CardTitle>
              <CardDescription>Recent security events and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 rounded-lg border">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{alert.type}</h4>
                        <p className="text-sm text-muted-foreground">
                          {alert.source} • {alert.time}
                        </p>
                      </div>
                      <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm">Count: {alert.count}</p>
                      <Button size="sm" variant="outline">
                        Investigate
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resource Usage */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Usage</CardTitle>
              <CardDescription>Current system resource utilization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>CPU Usage</span>
                  <span>67%</span>
                </div>
                <Progress value={67} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Memory Usage</span>
                  <span>45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Disk Usage</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Network I/O</span>
                  <span>32%</span>
                </div>
                <Progress value={32} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    {activity.status === "success" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common IT maintenance tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                <Button variant="outline" className="justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  Database Backup
                </Button>
                <Button variant="outline" className="justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Security Scan
                </Button>
                <Button variant="outline" className="justify-start">
                  <HardDrive className="w-4 h-4 mr-2" />
                  Disk Cleanup
                </Button>
                <Button variant="outline" className="justify-start">
                  <Wifi className="w-4 h-4 mr-2" />
                  Network Test
                </Button>
                <Button variant="outline" className="justify-start">
                  <Activity className="w-4 h-4 mr-2" />
                  Performance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
