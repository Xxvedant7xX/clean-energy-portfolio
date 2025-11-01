"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Home, BookOpen } from "lucide-react"
import NavItem from "./nav-item"

interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
  isCollapsed: boolean
}

export default function Sidebar({ currentPage, onNavigate, isCollapsed }: SidebarProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "activity1", label: "Activity 1", icon: BookOpen },
    { id: "activity2", label: "Activity 2", icon: BookOpen },
    { id: "activity3", label: "Activity 3", icon: BookOpen },
  ]

  if (!isMounted) return null

  return (
    <aside
      className={`hidden lg:flex flex-col bg-[var(--surface)] border-r border-[var(--border)] transition-all duration-300 ease-in-out fixed left-0 top-16 bottom-0`}
      style={{ width: isCollapsed ? "72px" : "280px" } as React.CSSProperties}
    >
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={currentPage === item.id}
            isCollapsed={isCollapsed}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>
    </aside>
  )
}
