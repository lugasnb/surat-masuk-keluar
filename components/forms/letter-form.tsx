"use client"

import type React from "react"
import { useState } from "react"
import { XIcon } from "@/lib/icons"
import { letterStorage } from "@/lib/storage"
import { generateLetterNumber } from "@/lib/calculations"
import type { Letter } from "@/types/letter"

interface LetterFormProps {
  type: "incoming" | "outgoing"
  onClose: () => void
  onSubmit: () => void
}

export default function LetterForm({ type, onClose, onSubmit }: LetterFormProps) {
  const [formData, setFormData] = useState({
    number: "",
    date: new Date().toISOString().split("T")[0],
    sender: "",
    recipient: "",
    subject: "",
    description: "",
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.subject.trim()) {
      alert("Perihal tidak boleh kosong")
      return
    }

    setLoading(true)

    const newLetter: Letter = {
      id: Date.now().toString(),
      number: formData.number || generateLetterNumber(type),
      date: formData.date,
      sender: type === "incoming" ? formData.sender : undefined,
      recipient: type === "outgoing" ? formData.recipient : undefined,
      subject: formData.subject,
      description: formData.description,
      type,
      status: "draft",
    }

    letterStorage.add(newLetter, type)
    setLoading(false)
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
            <h2 className="text-xl font-semibold">Tambah Surat {type === "incoming" ? "Masuk" : "Keluar"}</h2>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <XIcon size={20} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nomor Surat</label>
                <input
                  type="text"
                  placeholder="Otomatis jika kosong"
                  value={formData.number}
                  onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tanggal</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            {type === "incoming" ? (
              <div>
                <label className="block text-sm font-medium mb-2">Pengirim *</label>
                <input
                  type="text"
                  placeholder="Nama institusi/orang"
                  value={formData.sender}
                  onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium mb-2">Penerima *</label>
                <input
                  type="text"
                  placeholder="Nama institusi/orang"
                  value={formData.recipient}
                  onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Perihal *</label>
              <input
                type="text"
                placeholder="Masukkan perihal surat"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Keterangan/Isi Ringkas</label>
              <textarea
                placeholder="Masukkan keterangan atau ringkasan isi surat"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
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
                disabled={loading}
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50"
              >
                {loading ? "Menyimpan..." : "Simpan Surat"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
