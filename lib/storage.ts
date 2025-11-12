import type { Letter } from "@/types/letter"
import type { Disposition } from "@/types/disposition"

export const STORAGE_KEYS = {
  LETTERS_INCOMING: "letters_incoming",
  LETTERS_OUTGOING: "letters_outgoing",
  DISPOSITIONS: "dispositions",
} as const

export const letterStorage = {
  getIncoming: (): Letter[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.LETTERS_INCOMING) || "[]")
    } catch {
      return []
    }
  },

  getOutgoing: (): Letter[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.LETTERS_OUTGOING) || "[]")
    } catch {
      return []
    }
  },

  getAll: (): Letter[] => {
    return [...letterStorage.getIncoming(), ...letterStorage.getOutgoing()]
  },

  add: (letter: Letter, type: "incoming" | "outgoing"): void => {
    const key = type === "incoming" ? STORAGE_KEYS.LETTERS_INCOMING : STORAGE_KEYS.LETTERS_OUTGOING
    const existing = type === "incoming" ? letterStorage.getIncoming() : letterStorage.getOutgoing()
    localStorage.setItem(key, JSON.stringify([...existing, letter]))
  },

  delete: (id: string, type: "incoming" | "outgoing"): void => {
    const key = type === "incoming" ? STORAGE_KEYS.LETTERS_INCOMING : STORAGE_KEYS.LETTERS_OUTGOING
    const existing = type === "incoming" ? letterStorage.getIncoming() : letterStorage.getOutgoing()
    localStorage.setItem(key, JSON.stringify(existing.filter((l) => l.id !== id)))
  },

  update: (id: string, updates: Partial<Letter>, type: "incoming" | "outgoing"): void => {
    const key = type === "incoming" ? STORAGE_KEYS.LETTERS_INCOMING : STORAGE_KEYS.LETTERS_OUTGOING
    const existing = type === "incoming" ? letterStorage.getIncoming() : letterStorage.getOutgoing()
    const updated = existing.map((l) => (l.id === id ? { ...l, ...updates } : l))
    localStorage.setItem(key, JSON.stringify(updated))
  },
}

export const dispositionStorage = {
  getAll: (): Disposition[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.DISPOSITIONS) || "[]")
    } catch {
      return []
    }
  },

  add: (disposition: Disposition): void => {
    const existing = dispositionStorage.getAll()
    localStorage.setItem(STORAGE_KEYS.DISPOSITIONS, JSON.stringify([...existing, disposition]))
  },

  delete: (id: string): void => {
    const existing = dispositionStorage.getAll()
    localStorage.setItem(STORAGE_KEYS.DISPOSITIONS, JSON.stringify(existing.filter((d) => d.id !== id)))
  },

  update: (id: string, updates: Partial<Disposition>): void => {
    const existing = dispositionStorage.getAll()
    const updated = existing.map((d) => (d.id === id ? { ...d, ...updates } : d))
    localStorage.setItem(STORAGE_KEYS.DISPOSITIONS, JSON.stringify(updated))
  },
}
