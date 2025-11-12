import { updateDispositionStatus, deleteDisposition } from "@/lib/database-queries"
import { type NextRequest, NextResponse } from "next/server"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const disposition = await updateDispositionStatus(params.id, body.status)
    return NextResponse.json(disposition)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to update disposition" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await deleteDisposition(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to delete disposition" }, { status: 500 })
  }
}
