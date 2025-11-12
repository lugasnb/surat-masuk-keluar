"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { XIcon } from "@/lib/icons"

interface DispositionFormProps {
  onClose: () => void
  onSubmit: () => void
}

interface Letter {
  id: string
  number: string
  subject: string
}

export default function DispositionForm({ onClose, onSubmit }: DispositionFormProps) {
  const [formData, setFormData] = useState({
    letterId: "",
    from: "",
    to: "",
    notes: "",
    dueDate: "",
  })

  const [availableLetters, setAvailableLetters] = useState<Letter[]>([])
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null)

  useEffect(() => {
    const outgoing = JSON.parse(localStorage.getItem("letters_outgoing") || "[]")
    const incoming = JSON.parse(localStorage.getItem("letters_incoming") || "[]")
    const allLetters = [...outgoing, ...incoming]
    setAvailableLetters(allLetters)
  }, [])

  const handleLetterChange = (letterId: string) => {
    const letter = availableLetters.find((l) => l.id === letterId)
    setSelectedLetter(letter || null)
    setFormData({ ...formData, letterId })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedLetter) {
      alert("Pilih surat terlebih dahulu")
      return
    }

    const existing = JSON.parse(localStorage.getItem("dispositions") || "[]")

    const newDisposition = {
      id: Date.now().toString(),
      letterId: formData.letterId,
      letterNumber: selectedLetter.number,
      letterSubject: selectedLetter.subject,
      from: formData.from,
      to: formData.to,
      notes: formData.notes,
      status: "pending" as const,
      dueDate: formData.dueDate,
      createdDate: new Date().toISOString().split("T")[0],
    }

    localStorage.setItem("dispositions", JSON.stringify([...existing, newDisposition]))
    onSubmit()
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
            <h2 className="text-xl font-semibold">Buat Disposisi Baru</h2>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <XIcon size={20} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Pilih Surat</label>
              <select
                value={formData.letterId}
                onChange={(e) => handleLetterChange(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">-- Pilih Surat --</option>
                {availableLetters.map((letter) => (
                  <option key={letter.id} value={letter.id}>
                    {letter.number} - {letter.subject}
                  </option>
                ))}
              </select>
            </div>

            {selectedLetter && (
              <div className="p-3 bg-muted rounded-lg border border-border">
                <p className="text-xs text-muted-foreground uppercase font-semibold">Surat Terpilih</p>
                <p className="text-sm font-medium">{selectedLetter.number}</p>
                <p className="text-sm text-muted-foreground">{selectedLetter.subject}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Dari (Pengirim)</label>
                <input
                  type="text"
                  placeholder="Nama/bagian pengirim"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Kepada (Penerima)</label>
                <input
                  type="text"
                  placeholder="Nama/bagian penerima"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Selesai</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Catatan/Instruksi</label>
              <textarea
                placeholder="Masukkan catatan atau instruksi untuk penerima disposisi"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                required
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-border">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium"
              >
                Buat Disposisi
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
