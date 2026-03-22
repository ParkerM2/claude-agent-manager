---
name: dashboard
description: Start the Agent Manager dashboard to browse .claude folder contents, view agent activity, and edit documentation
---
# Dashboard

Start the claude-agent-manager dashboard.

## Instructions

1. Check if dashboard dependencies are installed (node_modules exists in the plugin's dashboard/ directory)
2. If not installed, run: npm install --prefix <plugin_root>/dashboard
3. Start the Vite dev server: npm run dev --prefix <plugin_root>/dashboard
4. Report the URL (default: http://localhost:4173) to the user
