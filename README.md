# claude-agent-manager

A Claude Code marketplace plugin that provides a browser-based dashboard for viewing `.claude` folder contents, agent activity, and workflow tracking.

## Installation

```bash
claude install <github-user>/claude-agent-manager
```

## Usage

Run the `/dashboard` slash command inside Claude Code:

```
/dashboard
```

This starts the Vite dev server and opens the dashboard at `http://localhost:4173` (default).

## What It Shows

- **.claude folder contents** — Browse agents, skills, progress files, and configuration
- **Agent activity** — View active and recent agent runs, task logs, and status
- **Workflow tracking** — Monitor workflow enforcement, progress events, and history

## Architecture

| Layer | Technology |
|---|---|
| Frontend structure | Feature-Sliced Design (FSD) |
| Build tool | Vite |
| UI framework | React |
| Component library | shadcn/ui |
| Backend | Node.js Express server (serves `.claude` data via local API) |

The plugin follows Feature-Sliced Design (FSD) conventions. Source lives in `dashboard/src/` with layers: `app`, `pages`, `widgets`, `features`, `entities`, `shared`.

## Development Setup

```bash
# Install dashboard dependencies
npm install --prefix dashboard

# Start the dev server
npm run dev --prefix dashboard
```

Or use the provided start scripts:

```bash
# Unix/macOS
bash scripts/start.sh

# Windows
scripts\start.bat
```

The dashboard dev server runs at `http://localhost:4173` by default.
