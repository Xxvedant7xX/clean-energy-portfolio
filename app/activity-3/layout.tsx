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
  const [currentPage, setCurrentPage] = useState("activity3")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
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
        {isMounted ? (
          children
        ) : (
          <div className="w-full pt-16 lg:pt-0">
            <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-20 lg:py-24">
              <div className="h-12 bg-[var(--surface)] rounded-lg mb-6 animate-pulse" />
              <div className="space-y-4">
                <div className="h-4 bg-[var(--surface)] rounded animate-pulse" />
                <div className="h-4 bg-[var(--surface)] rounded animate-pulse" />
                <div className="h-4 bg-[var(--surface)] rounded animate-pulse w-3/4" />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
