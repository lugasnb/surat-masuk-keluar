"use client"

import { NAV_ITEMS } from "@/lib/constants"

interface SidebarProps {
  currentView: string
  sidebarOpen: boolean
  onViewChange: (view: string) => void
  onClose: () => void
}

export default function Sidebar({ currentView, sidebarOpen, onViewChange, onClose }: SidebarProps) {
  return (
    <>
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } border-r border-border bg-card transition-all duration-300 ease-in-out overflow-hidden fixed lg:static h-full z-20 lg:z-auto`}
      >
        <div className="p-6 space-y-8 h-full flex flex-col">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-primary text-balance">Sistem Surat</h1>
            <p className="text-xs text-muted-foreground mt-2 text-balance">Manajemen Surat Keluar Masuk & Disposisi</p>
          </div>

          {/* Navigation */}
          <nav className="space-y-1 flex-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id)
                  onClose()
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                  currentView === item.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="text-xs text-muted-foreground border-t border-border pt-4">
            <p>Versi 1.0</p>
            <p className="mt-1">© 2025 Sistem Manajemen Surat</p>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 lg:hidden z-10" onClick={onClose} />}
    </>
  )
}
