"use client"

import { useState, useCallback } from "react"
import type { Disposition } from "@/types/disposition"
import { dispositionStorage } from "@/lib/storage"

export const useDispositions = () => {
  const [dispositions, setDispositions] = useState<Disposition[]>([])

  const loadDispositions = useCallback(() => {
    const data = dispositionStorage.getAll()
    setDispositions(data)
  }, [])

  const addDisposition = useCallback(
    (disposition: Disposition) => {
      dispositionStorage.add(disposition)
      loadDispositions()
    },
    [loadDispositions],
  )

  const deleteDisposition = useCallback(
    (id: string) => {
      dispositionStorage.delete(id)
      loadDispositions()
    },
    [loadDispositions],
  )

  const updateDisposition = useCallback(
    (id: string, updates: Partial<Disposition>) => {
      dispositionStorage.update(id, updates)
      loadDispositions()
    },
    [loadDispositions],
  )

  return {
    dispositions,
    loadDispositions,
    addDisposition,
    deleteDisposition,
    updateDisposition,
  }
}
