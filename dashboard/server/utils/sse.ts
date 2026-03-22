import type { ServerResponse } from 'node:http'

export const connectedClients = new Set<ServerResponse>()

export function setSSEHeaders(res: ServerResponse): void {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  })
  // Send initial comment to establish connection
  res.write(': connected\n\n')
}

export function sendSSEEvent(res: ServerResponse, data: unknown): void {
  if (!res.destroyed) {
    res.write(`data: ${JSON.stringify(data)}\n\n`)
  }
}

export function broadcastSSEEvent(data: unknown): void {
  for (const client of connectedClients) {
    sendSSEEvent(client, data)
  }
}
