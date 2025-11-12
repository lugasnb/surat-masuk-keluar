export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "incoming", label: "Surat Masuk", icon: "📥" },
  { id: "outgoing", label: "Surat Keluar", icon: "📤" },
  { id: "dispositions", label: "Disposisi", icon: "📋" },
] as const

export const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Terkirim" },
  { value: "received", label: "Diterima" },
] as const

export const DISPOSITION_STATUS = [
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Selesai" },
] as const

export const VIEW_TITLES = {
  dashboard: "Dashboard",
  incoming: "Daftar Surat Masuk",
  outgoing: "Daftar Surat Keluar",
  dispositions: "Daftar Disposisi",
} as const
