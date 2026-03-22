import type { IncomingMessage, ServerResponse } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { findProjectRoot } from '../utils/paths.js'

interface TreeNode {
  name: string
  type: 'file' | 'dir'
  path: string
  children?: TreeNode[]
}

const SKIP_DIRS = new Set(['node_modules', '.git'])

function buildTree(dirPath: string, relativeTo: string): TreeNode[] {
  let entries: fs.Dirent[]
  try {
    entries = fs.readdirSync(dirPath, { withFileTypes: true })
  } catch {
    return []
  }

  const nodes: TreeNode[] = []

  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue

    const fullPath = path.join(dirPath, entry.name)
    const relPath = path.relative(relativeTo, fullPath).replace(/\\/g, '/')

    if (entry.isDirectory()) {
      nodes.push({
        name: entry.name,
        type: 'dir',
        path: relPath,
        children: buildTree(fullPath, relativeTo),
      })
    } else if (entry.isFile()) {
      nodes.push({
        name: entry.name,
        type: 'file',
        path: relPath,
      })
    }
  }

  return nodes.sort((a, b) => {
    // Dirs before files, then alphabetical
    if (a.type !== b.type) return a.type === 'dir' ? -1 : 1
    return a.name.localeCompare(b.name)
  })
}

export function treeMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void): void {
  const url = new URL(req.url ?? '/', 'http://localhost')

  if (req.method !== 'GET' || url.pathname !== '/api/tree') {
    return next()
  }

  try {
    const projectRoot = findProjectRoot()
    const claudeDir = path.join(projectRoot, '.claude')

    if (!fs.existsSync(claudeDir)) {
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: '.claude directory not found' }))
      return
    }

    const tree = buildTree(claudeDir, projectRoot)
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ name: '.claude', type: 'dir', path: '.claude', children: tree }))
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: String(err) }))
  }
}
