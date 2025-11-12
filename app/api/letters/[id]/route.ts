import { getLetterById, updateLetterStatus, deleteLetter } from "@/lib/database-queries"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const letter = await getLetterById(params.id)
    if (!letter) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json(letter)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to fetch letter" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const letter = await updateLetterStatus(params.id, body.status)
    return NextResponse.json(letter)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to update letter" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await deleteLetter(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to delete letter" }, { status: 500 })
  }
}
