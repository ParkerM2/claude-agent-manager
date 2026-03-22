import type { IncomingMessage, ServerResponse } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { findProjectRoot } from '../utils/paths.js'

export function configMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void): void {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (req.method !== 'GET' || url.pathname !== '/api/config') {
    return next()
  }

  try {
    const projectRoot = findProjectRoot()
    const configPath = path.join(projectRoot, '.claude', 'workflow.json')

    if (!fs.existsSync(configPath)) {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({}))
      return
    }

    const content = fs.readFileSync(configPath, 'utf-8')
    const data = JSON.parse(content)
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: String(err) }))
  }
}
