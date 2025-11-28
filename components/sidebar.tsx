"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Link2, Wallet, MessageCircle, Settings, Lock, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/links", label: "Links", icon: Link2 },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/transactions", label: "Recent Transactions", icon: MessageCircle, badge: true },
]

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
  isMobileOpen?: boolean
  onMobileClose?: () => void
}

export function Sidebar({ isCollapsed, onToggle, isMobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {isMobileOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onMobileClose} />}

      <aside
        className={cn(
          "fixed left-0 top-0 h-screen bg-[#1E3A8A] text-white flex flex-col transition-all duration-300 z-50",
          "w-60",
          "md:translate-x-0",
          isCollapsed ? "md:w-16" : "md:w-60",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4 border-b border-white/10">
          <div className="flex items-center justify-center w-8 h-8 bg-[#2563EB] rounded-lg flex-shrink-0">
            <Lock className="w-4 h-4 text-white" />
          </div>
          <span className={cn("font-semibold text-sm", isCollapsed && "md:hidden")}>UNLOCKIN.ME</span>
          <button onClick={onMobileClose} className="ml-auto p-1 hover:bg-white/10 rounded md:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onMobileClose}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors relative",
                  isActive ? "bg-[#2563EB] text-white" : "text-white/80 hover:bg-white/10 hover:text-white",
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className={cn("text-sm font-medium", isCollapsed && "md:hidden")}>{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      "w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs",
                      isCollapsed ? "md:absolute md:top-1 md:right-1 md:w-4 md:h-4 md:text-[10px]" : "ml-auto",
                    )}
                  >
                    3
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-white/10 py-4">
          <Link
            href="/settings"
            onClick={onMobileClose}
            className={cn(
              "flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors",
              pathname === "/settings" ? "bg-[#2563EB] text-white" : "text-white/80 hover:bg-white/10 hover:text-white",
            )}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            <span className={cn("text-sm font-medium", isCollapsed && "md:hidden")}>Settings</span>
          </Link>

          {/* User Profile */}
          <div className="flex items-center gap-3 px-4 py-3 mx-2 mt-2">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage src="/user-profile-photo.png" />
              <AvatarFallback className="bg-[#2563EB] text-white text-xs">AT</AvatarFallback>
            </Avatar>
            <span className={cn("text-sm font-medium text-white/90", isCollapsed && "md:hidden")}>Adrian Tra</span>
          </div>
        </div>
      </aside>
    </>
  )
}
