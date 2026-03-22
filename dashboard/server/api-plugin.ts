import type { Plugin, ViteDevServer } from 'vite'
import path from 'node:path'
import { findProjectRoot } from './utils/paths.js'
import { treeMiddleware } from './middleware/tree.js'
import { fileMiddleware } from './middleware/file.js'
import { trackingMiddleware } from './middleware/tracking.js'
import { eventsMiddleware } from './middleware/events.js'
import { configMiddleware } from './middleware/config.js'
import { broadcastSSEEvent } from './utils/sse.js'

export function apiPlugin(): Plugin {
  return {
    name: 'claude-agent-manager-api',
    configureServer(server: ViteDevServer) {
      // Register all middleware (order matters — specific routes before generic)
      server.middlewares.use(eventsMiddleware)
      server.middlewares.use(treeMiddleware)
      server.middlewares.use(fileMiddleware)
      server.middlewares.use(trackingMiddleware)
      server.middlewares.use(configMiddleware)

      // Watch the .claude/ directory for changes
      const projectRoot = findProjectRoot()
      const claudeDir = path.join(projectRoot, '.claude')
      server.watcher.add(claudeDir)

      // Broadcast file changes to all SSE clients
      server.watcher.on('change', (filePath: string) => {
        if (filePath.includes('.claude')) {
          broadcastSSEEvent({
            type: 'file-change',
            path: filePath,
            event: 'change',
          })
        }
      })

      server.watcher.on('add', (filePath: string) => {
        if (filePath.includes('.claude')) {
          broadcastSSEEvent({
            type: 'file-change',
            path: filePath,
            event: 'add',
          })
        }
      })

      server.watcher.on('unlink', (filePath: string) => {
        if (filePath.includes('.claude')) {
          broadcastSSEEvent({
            type: 'file-change',
            path: filePath,
            event: 'unlink',
          })
        }
      })
    },
  }
}
