"use client"

import { useState } from "react"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"
import Dashboard from "@/components/dashboard/dashboard"
import LetterList from "@/components/letter/letter-list"
import LetterForm from "@/components/forms/letter-form"
import DispositionList from "@/components/disposition/disposition-list"

export default function Home() {
  const [currentView, setCurrentView] = useState<"dashboard" | "incoming" | "outgoing" | "dispositions">("dashboard")
  const [showForm, setShowForm] = useState(false)
  const [formType, setFormType] = useState<"incoming" | "outgoing">("outgoing")
  const [refresh, setRefresh] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddLetter = (type: "incoming" | "outgoing") => {
    setFormType(type)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
  }

  const handleFormSubmit = () => {
    setShowForm(false)
    setRefresh((prev) => prev + 1)
  }

  return (
    <main className="flex min-h-screen bg-background">
      <Sidebar
        currentView={currentView}
        sidebarOpen={sidebarOpen}
        onViewChange={setCurrentView}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        <Header
          currentView={currentView}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddLetter={() => handleAddLetter(currentView === "incoming" ? "incoming" : "outgoing")}
        />

        <div className="flex-1 overflow-auto">
          <div className="p-4 lg:p-6">
            {currentView === "dashboard" && <Dashboard />}
            {(currentView === "incoming" || currentView === "outgoing") && (
              <LetterList type={currentView} refresh={refresh} searchQuery={searchQuery} />
            )}
            {currentView === "dispositions" && <DispositionList refresh={refresh} searchQuery={searchQuery} />}
          </div>
        </div>
      </div>

      {showForm && <LetterForm type={formType} onClose={handleFormClose} onSubmit={handleFormSubmit} />}
    </main>
  )
}
