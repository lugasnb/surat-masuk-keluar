"use client"

import { XIcon, DownloadIcon, TrashIcon } from "@/lib/icons"

interface Letter {
  id: string
  number: string
  date: string
  sender?: string
  recipient?: string
  subject: string
  description: string
  type: "incoming" | "outgoing"
  status: "draft" | "sent" | "received"
}

interface LetterDetailModalProps {
  letter: Letter
  onClose: () => void
  onStatusChange: (letterId: string, status: "draft" | "sent" | "received") => void
  onDownload: (letter: Letter) => void
  onDelete: (letterId: string) => void
}

export default function LetterDetailModal({
  letter,
  onClose,
  onStatusChange,
  onDownload,
  onDelete,
}: LetterDetailModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-gray-100 text-gray-700"
      case "sent":
        return "bg-blue-100 text-blue-700"
      case "received":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "draft":
        return "Draft"
      case "sent":
        return "Terkirim"
      case "received":
        return "Diterima"
      default:
        return status
    }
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
            <div>
              <h2 className="text-xl font-semibold">Detail Surat</h2>
              <p className="text-sm text-muted-foreground mt-1">{letter.number}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <XIcon size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Status Section */}
            <div className="bg-muted/50 border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">Status Surat</p>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${getStatusColor(letter.status)}`}>
                    {getStatusLabel(letter.status)}
                  </span>
                </div>
                <div className="space-y-2">
                  {letter.type === "outgoing" && (
                    <>
                      <button
                        onClick={() => onStatusChange(letter.id, "sent")}
                        disabled={letter.status === "sent"}
                        className="block text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 disabled:opacity-50 transition-colors"
                      >
                        Tandai Terkirim
                      </button>
                      <button
                        onClick={() => onStatusChange(letter.id, "draft")}
                        disabled={letter.status === "draft"}
                        className="block text-sm px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors"
                      >
                        Kembalikan Draft
                      </button>
                    </>
                  )}
                  {letter.type === "incoming" && (
                    <>
                      <button
                        onClick={() => onStatusChange(letter.id, "received")}
                        disabled={letter.status === "received"}
                        className="block text-sm px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 disabled:opacity-50 transition-colors"
                      >
                        Tandai Diterima
                      </button>
                      <button
                        onClick={() => onStatusChange(letter.id, "draft")}
                        disabled={letter.status === "draft"}
                        className="block text-sm px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors"
                      >
                        Kembalikan Draft
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Informasi Dasar</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/30 p-3 rounded border border-border">
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Nomor Surat</p>
                  <p className="text-sm font-medium text-foreground">{letter.number}</p>
                </div>
                <div className="bg-muted/30 p-3 rounded border border-border">
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Tanggal Surat</p>
                  <p className="text-sm font-medium text-foreground">
                    {new Date(letter.date).toLocaleDateString("id-ID")}
                  </p>
                </div>
              </div>
            </div>

            {/* Correspondence Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{letter.type === "incoming" ? "Pengirim" : "Penerima"}</h3>
              <div className="bg-muted/30 p-3 rounded border border-border">
                <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">
                  {letter.type === "incoming" ? "Dari" : "Kepada"}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {letter.type === "incoming" ? letter.sender : letter.recipient}
                </p>
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Perihal</h3>
              <div className="bg-muted/30 p-3 rounded border border-border">
                <p className="text-sm text-foreground">{letter.subject}</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Keterangan / Isi Ringkas</h3>
              <div className="bg-muted/30 p-4 rounded border border-border">
                <p className="text-sm text-foreground whitespace-pre-wrap">{letter.description}</p>
              </div>
            </div>

            {/* Metadata */}
            <div className="text-xs text-muted-foreground border-t border-border pt-4">
              <p>ID Surat: {letter.id}</p>
              <p>Tipe: Surat {letter.type === "incoming" ? "Masuk" : "Keluar"}</p>
              <p>Dibuat: {new Date(letter.date).toLocaleDateString("id-ID")}</p>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t border-border p-6 bg-muted/30 flex gap-2">
            <button
              onClick={() => onDownload(letter)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors font-medium"
            >
              <DownloadIcon size={18} />
              Unduh
            </button>
            <button
              onClick={() => {
                if (confirm("Yakin ingin menghapus surat ini?")) {
                  onDelete(letter.id)
                  onClose()
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors font-medium"
            >
              <TrashIcon size={18} />
              Hapus
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors font-medium"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
