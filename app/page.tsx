"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import HomePage from "@/components/pages/home-page"
import Activity1Page from "@/components/pages/activity-1-page"
import Activity2Page from "@/components/pages/activity-2-page"
import Activity3Page from "@/components/pages/activity-3-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("sidebarCollapsed")
    if (saved !== null) {
      setIsCollapsed(JSON.parse(saved))
    }
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />
      case "activity1":
        return <Activity1Page />
      case "activity2":
        return <Activity2Page />
      case "activity3":
        return <Activity3Page />
      default:
        return <HomePage />
    }
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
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

      <main className="flex-1 overflow-y-auto lg:pt-0 lg:pl-[var(--sidebar-w)]">{renderPage()}</main>
    </div>
  )
}
