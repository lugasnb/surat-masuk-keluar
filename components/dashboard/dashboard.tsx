"use client"

import { useEffect, useState } from "react"
import { FileTextIcon, MailIcon, CheckCircleIcon, TrendingUpIcon } from "@/lib/icons"
import { letterStorage, dispositionStorage } from "@/lib/storage"
import { getDashboardStats } from "@/lib/calculations"
import type { DashboardStats } from "@/types/dashboard"

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOutgoing: 0,
    totalIncoming: 0,
    pendingDispositions: 0,
    thisMonth: 0,
  })

  useEffect(() => {
    const incoming = letterStorage.getIncoming()
    const outgoing = letterStorage.getOutgoing()
    const dispositions = dispositionStorage.getAll()

    const dashboardStats = getDashboardStats(incoming, outgoing, dispositions)
    setStats(dashboardStats)
  }, [])

  const statCards = [
    {
      label: "Total Surat Keluar",
      value: stats.totalOutgoing,
      icon: FileTextIcon,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Surat Masuk",
      value: stats.totalIncoming,
      icon: MailIcon,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 text-green-700",
    },
    {
      label: "Disposisi Pending",
      value: stats.pendingDispositions,
      icon: TrendingUpIcon,
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50 text-amber-700",
    },
    {
      label: "Surat Bulan Ini",
      value: stats.thisMonth,
      icon: CheckCircleIcon,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 text-purple-700",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon
          return (
            <div
              key={i}
              className={`${card.bgColor} p-6 rounded-lg border border-border hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium opacity-75">{card.label}</p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                </div>
                <Icon size={24} className="opacity-50" />
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Summary This Month */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-4">Ringkasan Bulan Ini</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-sm">Total Surat</span>
              <span className="font-semibold text-lg">{stats.thisMonth}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-sm">Disposisi Aktif</span>
              <span className="font-semibold text-lg">{stats.pendingDispositions}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <span className="text-sm">Surat Keluar</span>
              <span className="font-semibold text-lg">{stats.totalOutgoing}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Surat Masuk</span>
              <span className="font-semibold text-lg">{stats.totalIncoming}</span>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-4">Status Sistem</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm">Sistem Berjalan Normal</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm">Database Tersinkronisasi</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm">Semua Fitur Aktif</span>
            </div>
            <div className="text-xs text-muted-foreground mt-4 p-3 bg-muted rounded border border-border">
              Terakhir diperbarui: {new Date().toLocaleDateString("id-ID")} {new Date().toLocaleTimeString("id-ID")}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <h3 className="font-semibold text-primary mb-2">Tips Penggunaan</h3>
        <ul className="text-sm text-foreground space-y-2">
          <li>• Kelola surat masuk dan keluar dengan mudah dari menu navigasi</li>
          <li>• Buat disposisi untuk menginstruksikan tindakan pada penerima</li>
          <li>• Pantau status surat dan disposisi secara real-time</li>
          <li>• Unduh surat dalam format teks untuk arsip digital</li>
        </ul>
      </div>
    </div>
  )
}
