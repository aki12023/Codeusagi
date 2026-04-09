"use client"

import {BookOpen, Settings, Moon, Sun, LogOut } from "lucide-react"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import { FaGithub } from "react-icons/fa"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from "next/link"
import React from 'react'
import { signOut } from "@/lib/auth-client"

const AppSidebar = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname()

  const {data:session} = useSession()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navigationItems = [
    { title: "Dashboard", url: "/dashboard", icon:BookOpen },
    { title:"Repository", url:"/dashboard/repository", icon:FaGithub },
    { title:"Reviews", url:"/dashboard/reviews", icon:BookOpen },
    { title:"Subscriptions", url:"/dashboard/subscriptions", icon:BookOpen },
    { title:"Settings", url:"/dashboard/settings", icon:Settings },
  ]

  const isActive = (url:string)=>{
    return pathname === url || pathname.startsWith(url+ "/dashboard")
  }

  if(!mounted || !session) return null

  const user = session.user;
  const userName = user.name || "GUEST"
  const userEmail = user.email || ""
  const userAvatar = user.image || ""
  const userInitials = userName.split(" ").map((n)=>n[0]).join("").toUpperCase()

  return (
    <Sidebar>

      {/* HEADER */}
      <SidebarHeader className="border-b">
        <div className="flex flex-col gap-4 px-2 py-6">
          <div className="flex items-center gap-4 px-3 py-4 rounded-lg bg-sidebar-accent/50">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground">
              <FaGithub className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold tracking-wide">
                Connected Account
              </p>
              <p className="text-sm font-medium">@{userName}</p>
            </div>
          </div>
        </div>
      </SidebarHeader>

      {/* MENU */}
      <SidebarContent className="px-3 py-6 flex flex-col gap-1">
        <div className="mb-2">
          <p className="text-xs font-semibold px-3 mb-3 uppercase tracking-widest text-muted-foreground">
            Menu
          </p>
        </div>

        <SidebarMenu className="gap-2">
          {navigationItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                className={`h-11 px-4 rounded-lg transition-all duration-200 ${
                  isActive(item.url)
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    : "hover:bg-sidebar-accent/60 text-sidebar-foreground"
                }`}
              >
                <Link href={item.url} className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter className="border-t px-3 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>

              {/* TRIGGER */}
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full px-3 py-3 rounded-lg hover:bg-sidebar-accent">
                  <Avatar className="h-8 w-8 rounded-md">
                    <AvatarImage src={userAvatar} />
                    <AvatarFallback>{userInitials}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{userName}</span>
                </button>
              </DropdownMenuTrigger>

              {/* DROPDOWN */}
              <DropdownMenuContent
                className="w-80 rounded-lg"
                align="end"
                side="right"
                sideOffset={8}
              >

                {/* USER INFO */}
                <div className="flex items-center gap-3 px-4 py-4 bg-sidebar-accent/30 rounded-t-lg">
                  <Avatar className="h-12 w-12 rounded-lg shrink-0">
                    <AvatarImage src={userAvatar || "/placeholder.svg"} />
                    <AvatarFallback className="rounded-lg">
                      {userInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{userName}</p>
                    <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                  </div>
                </div>

                {/* DARK MODE */}
                <div className="px-2 py-3 border-t border-b">
                  <DropdownMenuItem asChild>
                    <button
                      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                      className="w-full px-3 py-3 flex items-center gap-3 rounded-md hover:bg-sidebar-accent/50 transition-colors text-sm font-medium"
                    >
                      {theme === "dark" ? (
                        <>
                          <Sun className="w-5 h-5 shrink-0" />
                          <span>Light Mode</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-5 h-5 shrink-0" />
                          <span>Dark Mode</span>
                        </>
                      )}
                    </button>
                  </DropdownMenuItem>
                </div>

                {/* SIGN OUT (exact like your image) */}
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer px-3 py-3 my-1 rounded-md hover:bg-red-500/10 hover:text-red-600 transition-colors font-medium flex items-center"
                >
                  <LogOut className="w-5 h-5 mr-3 shrink-0" />
                  Sign Out
                </DropdownMenuItem>

              </DropdownMenuContent>

            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

    </Sidebar>
  )
}

export default AppSidebar