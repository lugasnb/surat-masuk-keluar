export interface Disposition {
  id: string
  letterId: string
  letterNumber: string
  subject: string
  assignedTo: string
  instructions: string
  targetDate: string
  createdDate: string
  status: "pending" | "completed"
}
