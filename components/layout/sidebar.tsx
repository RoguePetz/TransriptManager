"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  BarChart3,
  FileText,
  GraduationCap,
  Home,
  LogOut,
  Menu,
  Settings,
  Shield,
  User,
  Users,
  BookOpen,
  ClipboardList,
  Download,
  Search,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  userRole: string
}

const roleMenus = {
  admin: [
    { icon: Home, label: "Dashboard", href: "/admin/dashboard" },
    { icon: Users, label: "Student Management", href: "/admin/students" },
    { icon: BookOpen, label: "Course Management", href: "/admin/courses" },
    { icon: FileText, label: "Grade Management", href: "/admin/grades" },
    { icon: ClipboardList, label: "Transcript Requests", href: "/admin/requests" },
    { icon: BarChart3, label: "Reports & Analytics", href: "/admin/reports" },
    { icon: Settings, label: "System Settings", href: "/admin/settings" },
  ],
  faculty: [
    { icon: Home, label: "Dashboard", href: "/faculty/dashboard" },
    { icon: Users, label: "My Students", href: "/faculty/students" },
    { icon: BookOpen, label: "My Courses", href: "/faculty/courses" },
    { icon: FileText, label: "Grade Entry", href: "/faculty/grades" },
    { icon: BarChart3, label: "Performance Reports", href: "/faculty/reports" },
  ],
  student: [
    { icon: Home, label: "Dashboard", href: "/student/dashboard" },
    { icon: User, label: "My Profile", href: "/student/profile" },
    { icon: BookOpen, label: "My Courses", href: "/student/courses" },
    { icon: FileText, label: "My Grades", href: "/student/grades" },
    { icon: Download, label: "Request Transcript", href: "/student/transcript-request" },
    { icon: ClipboardList, label: "Request History", href: "/student/requests" },
  ],
  registrar: [
    { icon: Home, label: "Dashboard", href: "/registrar/dashboard" },
    // { icon: Users, label: "Student Records", href: "/registrar/students" },
    { icon: FileText, label: "Transcript Generation", href: "/registrar/transcriptGeneration" },
    // { icon: ClipboardList, label: "Approval Queue", href: "/registrar/approvals" },
    // { icon: BarChart3, label: "Academic Reports", href: "/registrar/reports" },
    // { icon: Search, label: "Student Search", href: "/registrar/search" },
  ],
  it: [
    { icon: Home, label: "Dashboard", href: "/it/dashboard" },
    { icon: Settings, label: "System Maintenance", href: "/it/maintenance" },
    { icon: Shield, label: "Security Logs", href: "/it/security" },
    { icon: BarChart3, label: "System Analytics", href: "/it/analytics" },
    { icon: Bell, label: "Alerts & Monitoring", href: "/it/alerts" },
  ],
}

export function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const menuItems = roleMenus[userRole as keyof typeof roleMenus] || []

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("userRole")
      localStorage.removeItem("isAuthenticated")
    }
    router.push("/login")
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-screen">
      <div className="p-6 border-b border-gray-300">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-blue-600" />
          <div>
            <h2 className="font-semibold text-lg">TMS</h2>
            <p className="text-sm text-muted-foreground capitalize">{userRole}</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-2",
                    pathname === item.href && "bg-blue-50 text-blue-700 hover:bg-blue-100",
                  )}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      <div className="p-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden md:block fixed left-0 top-0 h-full w-64 border-r border-gray-300 bg-white z-40">
        <SidebarContent />
      </div>
    </>
  )
}
