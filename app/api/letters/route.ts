import { getLetters, createLetter } from "@/lib/database-queries"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const type = request.nextUrl.searchParams.get("type") as "incoming" | "outgoing" | null
    const letters = await getLetters(type || undefined)
    return NextResponse.json(letters)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to fetch letters" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const letter = await createLetter(body)
    return NextResponse.json(letter, { status: 201 })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to create letter" }, { status: 500 })
  }
}
