"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, ChevronLeft, ChevronRight } from "lucide-react"
import NavItem from "./nav-item"
import { Home, BookOpen } from "lucide-react"

interface HeaderProps {
  currentPage: string
  onNavigate: (page: string) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  isCollapsed: boolean
  onCollapseChange: (collapsed: boolean) => void
}

export default function Header({
  currentPage,
  onNavigate,
  sidebarOpen,
  setSidebarOpen,
  isCollapsed,
  onCollapseChange,
}: HeaderProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const [isClosing, setIsClosing] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const updateDesktop = () => setIsDesktop(window.innerWidth >= 1024)
    updateDesktop()
    window.addEventListener("resize", updateDesktop)
    return () => window.removeEventListener("resize", updateDesktop)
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
    if (isDesktop) {
      // lg+: toggle desktop sidebar collapse
      const newState = !isCollapsed
      onCollapseChange(newState)
      localStorage.setItem("sidebarCollapsed", JSON.stringify(newState))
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

  return (
    <>
      {/* <lg: Mobile/tablet header - full width with brand and hamburger */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[var(--surface)]/80 backdrop-blur border-b border-[var(--border)] flex items-center justify-between px-4 md:px-6 z-50 lg:hidden">
        <h1 className="text-lg font-semibold text-[var(--text)]">Vedant's Portfolio</h1>
        <button
          ref={hamburgerRef}
          onClick={handleHamburgerClick}
          aria-expanded={sidebarOpen}
          aria-label="Toggle navigation"
          className="p-2 hover:bg-[var(--border)] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/60 focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
        >
          {sidebarOpen && !isClosing ? (
            <X className="w-6 h-6 text-[var(--text)]" />
          ) : (
            <Menu className="w-6 h-6 text-[var(--text)]" />
          )}
        </button>
      </header>

      {/* lg+: Sticky desktop header - always visible with brand and hamburger */}
      <header className="hidden lg:flex fixed top-0 left-0 right-0 h-16 bg-[var(--surface)]/80 backdrop-blur border-b border-[var(--border)] items-center justify-between px-6 z-50">
        <h1 className="text-lg font-semibold text-[var(--text)]">Vedant's Portfolio</h1>
        <button
          ref={hamburgerRef}
          onClick={handleHamburgerClick}
          aria-expanded={!isCollapsed}
          aria-label="Toggle sidebar"
          className="p-2 hover:bg-[var(--border)] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/60 focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
        >
          {isCollapsed ? (
            <ChevronRight className="w-6 h-6 text-[var(--text)]" />
          ) : (
            <ChevronLeft className="w-6 h-6 text-[var(--text)]" />
          )}
        </button>
      </header>

      {/* <lg: Mobile drawer overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 transition-opacity duration-200 pointer-events-none z-40 ${
          drawerState === "open" ? "opacity-100 pointer-events-auto" : "opacity-0"
        }`}
        data-state={drawerState}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* <lg: Mobile drawer - slides in from left, overlays content */}
      <aside
        ref={drawerRef}
        className={`lg:hidden fixed inset-y-0 left-0 w-72 bg-[var(--surface)] border-r border-[var(--border)] shadow-xl transform will-change-transform transition-transform duration-300 ease-out z-40 ${
          drawerState === "open" ? "translate-x-0" : "-translate-x-full"
        }`}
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
