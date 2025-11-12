import { sql } from "./db"
import type { LetterFormData } from "@/types/letter"
import type { Disposition } from "@/types/disposition"

// Letter queries
export async function getLetters(type?: "incoming" | "outgoing") {
  try {
    const query = type
      ? "SELECT * FROM letters WHERE type = $1 ORDER BY date DESC, created_at DESC"
      : "SELECT * FROM letters ORDER BY date DESC, created_at DESC"

    const params = type ? [type] : []
    const result = await sql(query, params)
    return result
  } catch (error) {
    console.error("Error fetching letters:", error)
    throw error
  }
}

export async function getLetterById(id: string) {
  try {
    const result = await sql("SELECT * FROM letters WHERE id = $1", [id])
    return result[0] || null
  } catch (error) {
    console.error("Error fetching letter:", error)
    throw error
  }
}

export async function createLetter(data: LetterFormData & { type: "incoming" | "outgoing" }) {
  try {
    const result = await sql(
      `INSERT INTO letters (number, date, sender, recipient, subject, description, type)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [data.number, data.date, data.sender, data.recipient, data.subject, data.description, data.type],
    )
    return result[0]
  } catch (error) {
    console.error("Error creating letter:", error)
    throw error
  }
}

export async function updateLetterStatus(id: string, status: "draft" | "sent" | "received") {
  try {
    const result = await sql(
      "UPDATE letters SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [status, id],
    )
    return result[0]
  } catch (error) {
    console.error("Error updating letter status:", error)
    throw error
  }
}

export async function deleteLetter(id: string) {
  try {
    await sql("DELETE FROM letters WHERE id = $1", [id])
  } catch (error) {
    console.error("Error deleting letter:", error)
    throw error
  }
}

// Disposition queries
export async function getDispositions() {
  try {
    const result = await sql("SELECT * FROM dispositions ORDER BY target_date, created_at DESC")
    return result
  } catch (error) {
    console.error("Error fetching dispositions:", error)
    throw error
  }
}

export async function getDispositionsByStatus(status: "pending" | "completed") {
  try {
    const result = await sql("SELECT * FROM dispositions WHERE status = $1 ORDER BY target_date, created_at DESC", [
      status,
    ])
    return result
  } catch (error) {
    console.error("Error fetching dispositions:", error)
    throw error
  }
}

export async function createDisposition(data: Omit<Disposition, "id" | "createdDate"> & { created_date: string }) {
  try {
    const result = await sql(
      `INSERT INTO dispositions (letter_id, letter_number, subject, assigned_to, instructions, target_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [data.letterId, data.letterNumber, data.subject, data.assignedTo, data.instructions, data.targetDate],
    )
    return result[0]
  } catch (error) {
    console.error("Error creating disposition:", error)
    throw error
  }
}

export async function updateDispositionStatus(id: string, status: "pending" | "completed") {
  try {
    const result = await sql(
      "UPDATE dispositions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [status, id],
    )
    return result[0]
  } catch (error) {
    console.error("Error updating disposition:", error)
    throw error
  }
}

export async function deleteDisposition(id: string) {
  try {
    await sql("DELETE FROM dispositions WHERE id = $1", [id])
  } catch (error) {
    console.error("Error deleting disposition:", error)
    throw error
  }
}

export async function getDashboardStats() {
  try {
    const [incomingCount, outgoingCount, pendingDispositions, thisMonthLetters] = await Promise.all([
      sql("SELECT COUNT(*) as count FROM letters WHERE type = 'incoming'"),
      sql("SELECT COUNT(*) as count FROM letters WHERE type = 'outgoing'"),
      sql("SELECT COUNT(*) as count FROM dispositions WHERE status = 'pending'"),
      sql(`SELECT COUNT(*) as count FROM letters 
           WHERE DATE_TRUNC('month', date) = DATE_TRUNC('month', CURRENT_DATE)`),
    ])

    return {
      incomingCount: incomingCount[0]?.count || 0,
      outgoingCount: outgoingCount[0]?.count || 0,
      pendingDispositions: pendingDispositions[0]?.count || 0,
      thisMonthLetters: thisMonthLetters[0]?.count || 0,
    }
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    throw error
  }
}
