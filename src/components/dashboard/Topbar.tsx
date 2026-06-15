'use client'
import { Menu, Bell, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface TopbarProps {
  onToggleSidebar: () => void
}

export default function Topbar({ onToggleSidebar }: TopbarProps) {
  return (
    <header className="h-16 border-b border-white/10 flex items-center px-6 gap-4 bg-background/80 backdrop-blur-xl sticky top-0 z-20">
      <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="lg:hidden">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <Input
          placeholder="Search..."
          className="pl-10 bg-white/5 border-white/10 focus-visible:ring-indigo-500"
        />
      </div>
      <div className="flex items-center gap-4 ml-auto">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-indigo-500" />
        </Button>
        <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-medium">
          AM
        </div>
      </div>
    </header>
  )
}