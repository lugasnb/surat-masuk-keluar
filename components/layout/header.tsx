"use client"

import { MenuIcon, XIcon, SearchIcon } from "@/lib/icons"
import { VIEW_TITLES } from "@/lib/constants"

interface HeaderProps {
  currentView: string
  sidebarOpen: boolean
  onToggleSidebar: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
  onAddLetter?: () => void
}

export default function Header({
  currentView,
  sidebarOpen,
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  onAddLetter,
}: HeaderProps) {
  const isLetterView = currentView === "incoming" || currentView === "outgoing"
  const showSearch = currentView === "incoming" || currentView === "outgoing" || currentView === "dispositions"

  return (
    <header className="border-b border-border bg-card sticky top-0 z-10">
      <div className="p-4 lg:p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onToggleSidebar} className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors">
            {sidebarOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
          <h2 className="text-lg lg:text-xl font-semibold text-foreground text-balance">
            {VIEW_TITLES[currentView as keyof typeof VIEW_TITLES]}
          </h2>
        </div>

        {isLetterView && (
          <button
            onClick={onAddLetter}
            className="px-3 lg:px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 font-medium text-sm whitespace-nowrap hover:shadow-md"
          >
            + Tambah
          </button>
        )}
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="px-4 lg:px-6 pb-4">
          <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
            <SearchIcon size={18} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari surat..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-transparent outline-none text-sm flex-1 placeholder-muted-foreground"
            />
          </div>
        </div>
      )}
    </header>
  )
}
