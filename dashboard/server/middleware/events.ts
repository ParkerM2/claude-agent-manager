import type { IncomingMessage, ServerResponse } from 'node:http'
import { connectedClients, setSSEHeaders } from '../utils/sse.js'

export function eventsMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void): void {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (req.method !== 'GET' || url.pathname !== '/api/events') {
    return next()
  }

  setSSEHeaders(res)
  connectedClients.add(res)

  // Keep connection alive with periodic pings
  const pingInterval = setInterval(() => {
    if (!res.destroyed) {
      res.write(': ping\n\n')
    } else {
      clearInterval(pingInterval)
    }
  }, 30000)

  // Clean up on client disconnect
  req.on('close', () => {
    clearInterval(pingInterval)
    connectedClients.delete(res)
  })

  req.on('error', () => {
    clearInterval(pingInterval)
    connectedClients.delete(res)
  })
}
