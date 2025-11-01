"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, Home, BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import NavItem from "./nav-item"

interface MobileNavProps {
  currentPage: string
  onNavigate: (page: string) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export default function MobileNav({ currentPage, onNavigate, sidebarOpen, setSidebarOpen }: MobileNavProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const saved = localStorage.getItem("sidebarCollapsed")
    if (saved !== null) {
      setIsCollapsed(JSON.parse(saved))
    }
  }, [])

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "activity1", label: "Activity 1", icon: BookOpen },
    { id: "activity2", label: "Activity 2", icon: BookOpen },
    { id: "activity3", label: "Activity 3", icon: BookOpen },
  ]

  const handleNavigate = (page: string) => {
    onNavigate(page)
    closeSidebar()
  }

  const closeSidebar = () => {
    setIsClosing(true)
    setTimeout(() => {
      setSidebarOpen(false)
      setIsClosing(false)
      hamburgerRef.current?.focus()
    }, 200)
  }

  const handleHamburgerClick = () => {
    if (window.innerWidth >= 1024) {
      // lg+: toggle desktop sidebar collapse
      const newState = !isCollapsed
      setIsCollapsed(newState)
      localStorage.setItem("sidebarCollapsed", JSON.stringify(newState))
      // Notify parent of collapse state change
      document.documentElement.style.setProperty("--sidebar-w", newState ? "72px" : "280px")
    } else {
      // <lg: toggle mobile drawer
      setSidebarOpen(!sidebarOpen)
    }
  }

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sidebarOpen) {
        closeSidebar()
      }
    }
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [sidebarOpen])

  useEffect(() => {
    if (!sidebarOpen || !drawerRef.current) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return

      const focusableElements = drawerRef.current?.querySelectorAll(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      )
      if (!focusableElements || focusableElements.length === 0) return

      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [sidebarOpen])

  if (!isMounted) return null

  const drawerState = sidebarOpen && !isClosing ? "open" : "closed"
  const closingState = isClosing ? "ease-in" : "ease-out"

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-16 bg-[var(--surface)] border-b border-[var(--border)] flex items-center justify-between px-4 z-40 transition-colors duration-300">
        <h1 className="text-xl font-semibold text-[var(--text)] lg:hidden">Vedant's Portfolio</h1>
        <div className="flex-1" />
        <button
          ref={hamburgerRef}
          onClick={handleHamburgerClick}
          aria-expanded={sidebarOpen}
          aria-label="Toggle navigation"
          className="p-2 hover:bg-[var(--border)] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          {window.innerWidth < 1024 ? (
            // Mobile: show menu/X based on drawer state
            sidebarOpen && !isClosing ? (
              <X className="w-6 h-6 text-[var(--text)]" />
            ) : (
              <Menu className="w-6 h-6 text-[var(--text)]" />
            )
          ) : // Desktop: show collapse/expand chevron based on sidebar state
          isCollapsed ? (
            <ChevronRight className="w-6 h-6 text-[var(--text)]" />
          ) : (
            <ChevronLeft className="w-6 h-6 text-[var(--text)]" />
          )}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 transition-opacity duration-200 pointer-events-none z-30 ${
          drawerState === "open" ? "opacity-100 pointer-events-auto" : "opacity-0"
        }`}
        data-state={drawerState}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        ref={drawerRef}
        className={`lg:hidden fixed inset-y-0 left-0 w-72 bg-[var(--surface)] border-r border-[var(--border)] shadow-xl transform will-change-transform transition-transform duration-300 ${
          closingState === "ease-in" ? "ease-in" : "ease-out"
        } z-30 ${drawerState === "open" ? "translate-x-0" : "-translate-x-full"}`}
        data-state={drawerState}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <nav className="p-6 space-y-2 pt-20">
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={currentPage === item.id}
              isCollapsed={false}
              onClick={() => handleNavigate(item.id)}
            />
          ))}
        </nav>
      </aside>
    </>
  )
}
