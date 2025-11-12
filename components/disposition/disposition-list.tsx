"use client"

import { useEffect, useState, useMemo } from "react"
import { TrashIcon, CheckIcon } from "@/lib/icons"
import DispositionForm from "@/components/forms/disposition-form"
import type { Disposition } from "@/types/disposition"
import { dispositionStorage } from "@/lib/storage"

interface DispositionListProps {
  refresh: number
  searchQuery: string
}

export default function DispositionList({ refresh, searchQuery }: DispositionListProps) {
  const [dispositions, setDispositions] = useState<Disposition[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const data = dispositionStorage.getAll()
    setDispositions(data)
  }, [refresh])

  const filteredDispositions = useMemo(() => {
    if (!searchQuery) return dispositions
    const query = searchQuery.toLowerCase()
    return dispositions.filter(
      (d) =>
        d.letterNumber.toLowerCase().includes(query) ||
        d.letterSubject.toLowerCase().includes(query) ||
        d.from.toLowerCase().includes(query) ||
        d.to.toLowerCase().includes(query) ||
        d.notes.toLowerCase().includes(query),
    )
  }, [dispositions, searchQuery])

  const handleDelete = (id: string) => {
    if (!confirm("Yakin ingin menghapus disposisi ini?")) return

    const updated = dispositions.filter((d) => d.id !== id)
    dispositionStorage.setAll(updated)
    setDispositions(updated)
  }

  const handleToggleStatus = (id: string) => {
    const updated = dispositions.map((d) =>
      d.id === id ? { ...d, status: d.status === "pending" ? "completed" : "pending" } : d,
    )
    dispositionStorage.setAll(updated)
    setDispositions(updated)
  }

  const pendingCount = filteredDispositions.filter((d) => d.status === "pending").length
  const completedCount = filteredDispositions.filter((d) => d.status === "completed").length

  return (
    <div className="space-y-4">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all duration-200 font-medium hover:shadow-md"
        >
          + Buat Disposisi
        </button>

        {/* Summary Stats */}
        <div className="flex gap-3 flex-1 flex-wrap">
          <div className="flex-1 min-w-[150px] bg-amber-50 border border-border rounded-lg p-3 text-sm">
            <p className="text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold text-amber-700">{pendingCount}</p>
          </div>
          <div className="flex-1 min-w-[150px] bg-green-50 border border-border rounded-lg p-3 text-sm">
            <p className="text-muted-foreground">Selesai</p>
            <p className="text-2xl font-bold text-green-700">{completedCount}</p>
          </div>
        </div>
      </div>

      {filteredDispositions.length === 0 ? (
        <div className="text-center py-12 bg-card border border-border rounded-lg">
          <TrashIcon className="mx-auto mb-3 text-muted-foreground opacity-50" size={48} />
          <p className="text-muted-foreground">
            {dispositions.length === 0 ? "Belum ada disposisi" : "Tidak ada hasil pencarian"}
          </p>
        </div>
      ) : (
        dispositions.length > 0 &&
        filteredDispositions.map((disposition, index) => (
          <div
            key={disposition.id}
            className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 hover:border-primary/50 animate-in fade-in slide-in-from-top-2 ${
              disposition.status === "completed" ? "opacity-75" : ""
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <button
              onClick={() => setExpandedId(expandedId === disposition.id ? null : disposition.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted transition-colors"
            >
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground truncate">{disposition.letterNumber}</p>
                    <p className="text-sm text-muted-foreground truncate">{disposition.letterSubject}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Dari: {disposition.from} → Ke: {disposition.to}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${
                    disposition.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                  }`}
                >
                  {disposition.status === "pending" ? "Pending" : "Selesai"}
                </span>
              </div>
            </button>

            {expandedId === disposition.id && (
              <div className="border-t border-border p-4 bg-muted/30 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Dari</p>
                    <p className="text-sm font-medium">{disposition.from}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Kepada</p>
                    <p className="text-sm font-medium">{disposition.to}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Tanggal Disposisi</p>
                    <p className="text-sm">{new Date(disposition.createdDate).toLocaleDateString("id-ID")}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Target Selesai</p>
                    <p className="text-sm">{new Date(disposition.dueDate).toLocaleDateString("id-ID")}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Catatan</p>
                  <p className="text-sm">{disposition.notes}</p>
                </div>

                <div className="flex gap-2 pt-2 flex-wrap">
                  <button
                    onClick={() => handleToggleStatus(disposition.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded hover:opacity-90 transition-all duration-200 text-sm font-medium hover:shadow-md ${
                      disposition.status === "pending"
                        ? "bg-green-100 text-green-700"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {disposition.status === "pending" ? (
                      <>
                        <CheckIcon size={16} />
                        Tandai Selesai
                      </>
                    ) : (
                      <>
                        {/* <ClockIcon size={16} /> */}
                        Buka Kembali
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(disposition.id)}
                    className="flex items-center gap-2 px-3 py-2 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90 transition-all duration-200 text-sm font-medium hover:shadow-md"
                  >
                    <TrashIcon size={16} />
                    Hapus
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}

      {showForm && (
        <DispositionForm
          onClose={() => setShowForm(false)}
          onSubmit={() => {
            setShowForm(false)
            const data = dispositionStorage.getAll()
            setDispositions(data)
          }}
        />
      )}
    </div>
  )
}
