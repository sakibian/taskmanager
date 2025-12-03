'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Home, LayoutDashboard, LogOut, User } from 'lucide-react'
import Dashboard from '@/components/dashboard/Dashboard'
import { supabase } from '@/lib/supabase'

interface NavigationProps {
  currentView: 'landing' | 'dashboard'
  onViewChange: (view: 'landing' | 'dashboard') => void
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
    onViewChange('landing')
  }

  if (currentView === 'landing') {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      <div className="w-64 bg-card border-r border-border">
        <div className="p-6">
          <h1 className="text-xl font-semibold text-foreground">TaskMaster</h1>
        </div>
        <nav className="p-4">
          <Button
            variant="ghost"
            className="w-full justify-start mb-2"
            onClick={() => onViewChange('landing')}
          >
            <Home className="w-5 h-5 mr-3" />
            Home
          </Button>
          <Button
            variant="default"
            className="w-full justify-start mb-2"
            onClick={() => onViewChange('dashboard')}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </nav>
      </div>

      <div className="flex-1">
        <Dashboard />
      </div>
    </div>
  )
}