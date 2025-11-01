"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState("activity1")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("sidebarCollapsed")
    if (saved !== null) {
      setIsCollapsed(JSON.parse(saved))
    }
  }, [])

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
    switch (page) {
      case "home":
        router.push("/")
        break
      case "activity1":
        router.push("/activity-1")
        break
      case "activity2":
        router.push("/activity-2")
        break
      case "activity3":
        router.push("/activity-3")
        break
    }
  }

  const sidebarWidth = isCollapsed ? "72px" : "280px"

  return (
    <div
      className="flex h-screen bg-[var(--bg)] overflow-hidden"
      style={{ "--sidebar-w": sidebarWidth } as React.CSSProperties}
    >
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} isCollapsed={isCollapsed} />

      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        isCollapsed={isCollapsed}
        onCollapseChange={setIsCollapsed}
      />

      <main className="flex-1 overflow-y-auto transition-all duration-300 ease-in-out lg:pt-16 lg:pl-[var(--sidebar-w)]">
        {children}
      </main>
    </div>
  )
}
