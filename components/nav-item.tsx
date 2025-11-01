"use client"

import type { LucideIcon } from "lucide-react"

interface NavItemProps {
  icon: LucideIcon
  label: string
  isActive: boolean
  isCollapsed: boolean
  onClick: () => void
}

export default function NavItem({ icon: Icon, label, isActive, isCollapsed, onClick }: NavItemProps) {
  return (
    <div className="group relative">
      <button
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sidebar-ring ${
          isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
            : "text-sidebar-foreground hover:bg-sidebar-accent/50"
        } ${isCollapsed ? "justify-center px-3" : ""}`}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        {!isCollapsed && <span className="text-base">{label}</span>}
      </button>

      {/* Tooltip for collapsed state */}
      {isCollapsed && (
        <div className="absolute left-full ml-2 px-3 py-2 bg-sidebar-foreground text-sidebar rounded-md text-sm font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity pointer-events-none z-50">
          {label}
        </div>
      )}
    </div>
  )
}
