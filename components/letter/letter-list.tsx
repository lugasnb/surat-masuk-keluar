"use client"

import LetterDetailModal from "./letter-detail-modal"
import { useEffect, useState } from "react"
import type { Letter } from "@/types/letter"
import { letterStorage } from "@/lib/storage"
import { formatDate } from "@/lib/calculations"
import { TrashIcon, EyeIcon, ShareIcon } from "@/lib/icons"

interface LetterListProps {
  type: "incoming" | "outgoing"
  refresh: number
  searchQuery: string
}

export default function LetterList({ type, refresh, searchQuery }: LetterListProps) {
  const [letters, setLetters] = useState<Letter[]>([])
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null)

  useEffect(() => {
    const data = type === "incoming" ? letterStorage.getIncoming() : letterStorage.getOutgoing()
    setLetters(data)
  }, [type, refresh])

  const filteredLetters = letters.filter(
    (letter) =>
      letter.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      letter.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      letter.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (letter.sender?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
      (letter.recipient?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false),
  )

  const handleDelete = (id: string) => {
    if (!confirm("Yakin ingin menghapus surat ini?")) return

    const updated = letters.filter((l) => l.id !== id)
    letterStorage.setLetters(type, updated)
    setLetters(updated)
    if (selectedLetter?.id === id) {
      setSelectedLetter(null)
    }
  }

  const handleViewDetail = (letter: Letter) => {
    setSelectedLetter(letter)
  }

  const handleDownloadLetter = (letter: Letter) => {
    const content = `
SURAT ${letter.type === "incoming" ? "MASUK" : "KELUAR"}

Nomor Surat: ${letter.number}
Tanggal: ${formatDate(letter.date)}
${letter.type === "incoming" ? `Pengirim: ${letter.sender}` : `Penerima: ${letter.recipient}`}
Perihal: ${letter.subject}

KETERANGAN:
${letter.description}

---
Diunduh: ${formatDate(new Date())}
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", `${letter.number}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <>
      <div className="space-y-3">
        {filteredLetters.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-lg">
            <p className="text-muted-foreground">
              {letters.length === 0
                ? `Belum ada surat ${type === "incoming" ? "masuk" : "keluar"}`
                : "Tidak ada hasil pencarian"}
            </p>
            {letters.length === 0 && (
              <p className="text-xs text-muted-foreground mt-1">Klik tombol "Tambah Surat" untuk membuat surat baru</p>
            )}
          </div>
        ) : (
          filteredLetters.map((letter, index) => (
            <div
              key={letter.id}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 animate-in fade-in slide-in-from-top-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
                className="w-full p-4 flex items-center justify-between hover:bg-muted transition-colors"
              >
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground truncate">{letter.number}</p>
                      <p className="text-sm text-muted-foreground truncate">{letter.subject}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{formatDate(letter.date)}</p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${
                      letter.status === "draft"
                        ? "bg-muted text-muted-foreground"
                        : letter.status === "sent"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {letter.status === "draft" ? "Draft" : letter.status === "sent" ? "Terkirim" : "Diterima"}
                  </span>
                </div>
              </button>

              {selectedLetter === letter && (
                <div className="border-t border-border p-4 bg-muted/30 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">Nomor Surat</p>
                      <p className="text-sm font-medium">{letter.number}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">Tanggal</p>
                      <p className="text-sm font-medium">{formatDate(letter.date)}</p>
                    </div>
                  </div>

                  {type === "incoming" && letter.sender && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">Pengirim</p>
                      <p className="text-sm">{letter.sender}</p>
                    </div>
                  )}

                  {type === "outgoing" && letter.recipient && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">Penerima</p>
                      <p className="text-sm">{letter.recipient}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Perihal</p>
                    <p className="text-sm">{letter.subject}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Keterangan</p>
                    <p className="text-sm line-clamp-3">{letter.description}</p>
                  </div>

                  <div className="flex gap-2 pt-2 flex-wrap">
                    <button
                      onClick={() => handleViewDetail(letter)}
                      className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-all duration-200 text-sm font-medium hover:shadow-md"
                    >
                      <EyeIcon size={16} />
                      Detail
                    </button>
                    <button
                      onClick={() => handleDownloadLetter(letter)}
                      className="flex items-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary/90 transition-all duration-200 text-sm font-medium hover:shadow-md"
                    >
                      <ShareIcon size={16} />
                      Unduh
                    </button>
                    <button
                      onClick={() => handleDelete(letter.id)}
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
      </div>

      {/* Letter Detail Modal */}
      {selectedLetter && (
        <LetterDetailModal
          letter={selectedLetter}
          onClose={() => setSelectedLetter(null)}
          onDownload={handleDownloadLetter}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}
