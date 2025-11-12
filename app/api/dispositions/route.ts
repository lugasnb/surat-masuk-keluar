import { getDispositions, createDisposition } from "@/lib/database-queries"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const dispositions = await getDispositions()
    return NextResponse.json(dispositions)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to fetch dispositions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const disposition = await createDisposition(body)
    return NextResponse.json(disposition, { status: 201 })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to create disposition" }, { status: 500 })
  }
}
