export interface Monitor {
  id: number
  name: string
  url: string
  type: "portal" | "service" | "transparency"
}

export interface Check {
  id: number
  monitor_id: number
  date: Date
  uptime_status: 0 | 1
  response_time_ms: number
  createdAt: Date 
  updatedAt?: Date
}