import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export function findProjectRoot(): string {
  // Walk up from this file's location looking for .claude/ directory
  let current = path.dirname(fileURLToPath(import.meta.url))
  const root = path.parse(current).root

  while (current !== root) {
    if (fs.existsSync(path.join(current, '.claude'))) {
      return current
    }
    current = path.dirname(current)
  }

  // Fallback: use process.cwd()
  return process.cwd()
}

export function resolveClaudePath(projectRoot: string, relativePath: string): string {
  const claudeRoot = path.join(projectRoot, '.claude')
  // Normalize and resolve the path
  const resolved = path.resolve(claudeRoot, relativePath.replace(/^\.claude\//, ''))
  return resolved
}

export function isPathSafe(projectRoot: string, requestedPath: string): boolean {
  const claudeRoot = path.resolve(projectRoot, '.claude')
  const resolved = path.resolve(requestedPath)
  // Ensure the resolved path starts with the claude root
  return resolved.startsWith(claudeRoot + path.sep) || resolved === claudeRoot
}
