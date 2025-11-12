import type { Letter } from "@/types/letter"
import type { Disposition } from "@/types/disposition"

export const getDashboardStats = (incoming: Letter[], outgoing: Letter[], dispositions: Disposition[]) => {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const thisMonth = [...incoming, ...outgoing].filter((letter) => {
    const date = new Date(letter.date)
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear
  }).length

  return {
    totalOutgoing: outgoing.length,
    totalIncoming: incoming.length,
    pendingDispositions: dispositions.filter((d) => d.status === "pending").length,
    thisMonth,
  }
}

export const generateLetterNumber = (type: "incoming" | "outgoing"): string => {
  return `${type === "incoming" ? "IN" : "OUT"}-${Date.now()}`
}

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
