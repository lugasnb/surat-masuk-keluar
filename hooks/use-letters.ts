"use client"

import { useState, useCallback } from "react"
import type { Letter } from "@/types/letter"
import { letterStorage } from "@/lib/storage"

export const useLetters = (type: "incoming" | "outgoing") => {
  const [letters, setLetters] = useState<Letter[]>([])

  const loadLetters = useCallback(() => {
    const data = type === "incoming" ? letterStorage.getIncoming() : letterStorage.getOutgoing()
    setLetters(data)
  }, [type])

  const addLetter = useCallback(
    (letter: Letter) => {
      letterStorage.add(letter, type)
      loadLetters()
    },
    [type, loadLetters],
  )

  const deleteLetter = useCallback(
    (id: string) => {
      letterStorage.delete(id, type)
      loadLetters()
    },
    [type, loadLetters],
  )

  const updateLetter = useCallback(
    (id: string, updates: Partial<Letter>) => {
      letterStorage.update(id, updates, type)
      loadLetters()
    },
    [type, loadLetters],
  )

  return {
    letters,
    loadLetters,
    addLetter,
    deleteLetter,
    updateLetter,
  }
}
