import type { IncomingMessage, ServerResponse } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { findProjectRoot } from '../utils/paths.js'

function parseJsonLines(content: string): unknown[] {
  return content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line)
      } catch {
        return null
      }
    })
    .filter((item) => item !== null)
}

export function trackingMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void): void {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (req.method !== 'GET') {
    return next()
  }

  // Match /api/tracking or /api/tracking/:id
  const trackingBase = '/api/tracking'
  if (!url.pathname.startsWith(trackingBase)) {
    return next()
  }

  const projectRoot = findProjectRoot()
  const trackingDir = path.join(projectRoot, '.claude', 'tracking')

  // GET /api/tracking — return index
  if (url.pathname === trackingBase || url.pathname === trackingBase + '/') {
    const indexPath = path.join(trackingDir, 'index.json')

    try {
      if (!fs.existsSync(indexPath)) {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify([]))
        return
      }

      const content = fs.readFileSync(indexPath, 'utf-8')
      const data = JSON.parse(content)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(data))
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: String(err) }))
    }
    return
  }

  // GET /api/tracking/:id — return manifest + last 50 events
  const id = url.pathname.slice(trackingBase.length + 1)
  if (!id || id.includes('/') || id.includes('..')) {
    res.writeHead(400, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Invalid tracking ID' }))
    return
  }

  const featureDir = path.join(trackingDir, id)
  const manifestPath = path.join(featureDir, 'manifest.json')
  const eventsPath = path.join(featureDir, 'events.jsonl')

  try {
    let manifest: unknown = null
    if (fs.existsSync(manifestPath)) {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Feature not found' }))
      return
    }

    let events: unknown[] = []
    if (fs.existsSync(eventsPath)) {
      const content = fs.readFileSync(eventsPath, 'utf-8')
      const all = parseJsonLines(content)
      events = all.slice(-50)
    }

    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ manifest, events }))
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: String(err) }))
  }
}
