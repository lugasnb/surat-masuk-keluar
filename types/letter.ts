export interface Letter {
  id: string
  number: string
  date: string
  sender?: string
  recipient?: string
  subject: string
  description: string
  type: "incoming" | "outgoing"
  status: "draft" | "sent" | "received"
}

export interface LetterFormData {
  number: string
  date: string
  sender: string
  recipient: string
  subject: string
  description: string
}
