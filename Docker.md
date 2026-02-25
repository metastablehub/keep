# Encarta On-Call — Custom Keep Deployment

## Project Overview

This project customizes [Keep HQ](https://keephq.dev) to integrate with OneUptime (rebranded as **Encarta On-Call**) for incident management at Splunk. The goal is a one-click Docker deployment that includes all provider integrations, workflow automation, UI changes, and branding.

---

## Changes Made

### 1. OneUptime Provider — Rebranded to "Encarta On-Call"

**Files modified:**

- `keep/providers/oneuptime_provider/oneuptime_provider.py`
  - Changed `PROVIDER_DISPLAY_NAME` from `"OneUptime"` to `"Encarta On-Call"`.
- `keep-ui/public/icons/oneuptime-icon.png`
  - Replaced the default OneUptime icon with a custom wheat logo (`wheat.png`).

### 2. Workflow YAML — Incident-to-OneUptime Automation

**File modified:** `examples/workflows/oneuptime.yml`

Two workflows were rewritten:

#### a. OneUptime Incident Creator

- **Trigger:** `incident` (on `created` event), replacing the previous `alert` trigger.
- **Why:** The original workflow used `{{ alert.name }}` and `{{ alert.description }}` which do not exist in the workflow context when triggered by automation. Incidents in Keep expose `{{ incident.user_generated_name }}` and `{{ incident.user_summary }}` instead.
- **Action:** Calls the OneUptime provider's `_notify()` method to create an incident via `POST /api/incident`.

#### b. OneUptime Incident Resolver

- **Trigger:** `incident` (on `updated` event).
- **Condition:** Only fires when `incident.status == 'resolved'` and an `oneuptime_incident_id` exists.
- **Action:** Calls the OneUptime provider to resolve the corresponding incident via `PUT /api/incident/{id}`.

### 3. Correlation Rule — Every Alert Becomes an Incident

A correlation rule was configured in Keep so that **every incoming alert, regardless of severity**, is automatically converted into a Keep incident. This ensures the incident-triggered workflow (above) fires for all alerts.

- **Rule:** CEL expression `true` (matches all alerts).
- **Grouping:** By `fingerprint` to avoid duplicate incidents for the same alert.
- **Threshold:** 1 alert triggers incident creation.

### 4. UI Bug Fix — CorrelationForm Select.Item

**File modified:** `keep-ui/app/(keep)/rules/CorrelationSidebar/CorrelationForm.tsx`

- **Bug:** The Radix UI `<Select.Item>` component threw an error when given an empty string `""` as the `value` prop for the "No assignment" option.
- **Fix:** Used a sentinel value `"__no_assignment__"` for the "No assignment" option and converted it back to an empty string in the `onValueChange` handler.

---

## Docker Deployment

### Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  keep-frontend   │────▶│  keep-backend    │────▶│  websocket-srv  │
│  (Next.js)       │     │  (FastAPI)       │     │  (Soketi)       │
│  Port 3000       │     │  Port 8080       │     │  Port 6001      │
│                  │     │                  │     │                  │
│  Custom logo     │     │  Encarta On-Call │     │  Real-time       │
│  UI fixes        │     │  provider        │     │  updates         │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### Files

| File | Purpose |
|------|---------|
| `docker-compose.encarta.yml` | Production compose file — builds from source |
| `docker-compose.common.yml` | Shared service definitions (ports, env vars) |
| `docker/Dockerfile.api` | Backend image (Python 3.13, Alpine) |
| `docker/Dockerfile.ui` | Frontend image (Node 20, Alpine, Next.js) |

### One-Click Deployment

Set `KEEP_HOST` to the VM's IP address (or domain name), then run:

```bash
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.yml up -d --build
```

For example, on a VM with IP `34.123.227.10`:

```bash
KEEP_HOST=34.123.227.10 docker compose -f docker-compose.encarta.yml up -d --build
```

If `KEEP_HOST` is not set, it defaults to `localhost` (fine for local development).

This single command:

1. Builds the **API image** (`encarta-oncall-api:latest`) from the project root, packaging:
   - The "Encarta On-Call" provider with custom display name
   - All workflow definitions in `examples/`
   - The full Keep backend with all dependencies

2. Builds the **UI image** (`encarta-oncall-ui:latest`) from `keep-ui/`, packaging:
   - The custom wheat logo for the Encarta On-Call provider
   - The CorrelationForm bug fix
   - The full Next.js production build

3. Pulls the **Soketi** WebSocket server image for real-time updates.

4. Starts all three services with correct networking and environment variables.

### Stopping

```bash
docker compose -f docker-compose.encarta.yml down
```

### Rebuilding After Changes

```bash
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.yml up -d --build
```

The `--build` flag forces Docker to rebuild images from source, picking up any new changes.

---

## Deploying on a New VM (Step-by-Step)

Follow these steps to deploy Encarta On-Call on a fresh VM with a different IP address.

### Prerequisites

- **Docker Engine** (v20+) and **Docker Compose** (v2+) installed
- **Git** installed
- Ports **3000**, **8080**, and **6001** open in the VM's firewall / security group
- At least **4 GB RAM** and **10 GB disk** (the Next.js build is memory-intensive)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd keep
```

### Step 2: Create the State Directory

```bash
mkdir -p state
```

This directory persists the SQLite database and provider secrets across container restarts.

### Step 3: Find Your VM's IP Address

```bash
# External/public IP (for cloud VMs)
curl -s ifconfig.me

# Or internal IP
hostname -I | awk '{print $1}'
```

Note the IP — you'll use it in the next step.

### Step 4: Build and Start

```bash
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.yml up -d --build
```

Replace `<YOUR_VM_IP>` with the actual IP from Step 3. For example:

```bash
KEEP_HOST=10.0.0.42 docker compose -f docker-compose.encarta.yml up -d --build
```

The first build takes **10-15 minutes** (Next.js compilation is slow). Subsequent starts reuse cached images and take seconds.

### Step 5: Verify

Open in your browser:

- **UI:** `http://<YOUR_VM_IP>:3000`
- **API Docs:** `http://<YOUR_VM_IP>:8080/docs`

Check all services are running:

```bash
docker compose -f docker-compose.encarta.yml ps
```

Check logs if something is wrong:

```bash
docker compose -f docker-compose.encarta.yml logs -f
```

### Step 6: Configure the Encarta On-Call Provider

1. Go to `http://<YOUR_VM_IP>:3000/providers`
2. Find **"Encarta On-Call"** (with the wheat logo)
3. Click to configure it with your OneUptime credentials:
   - **API Key** — from your OneUptime project settings
   - **Project ID** — your OneUptime project UUID
   - **OneUptime URL** — e.g., `http://34.132.130.43`

### Step 7: Create the Correlation Rule

1. Go to `http://<YOUR_VM_IP>:3000/rules`
2. Create a new rule:
   - **Name:** "All Alerts to Incidents"
   - **CEL Expression:** `true`
   - **Grouping:** `fingerprint`
   - **Threshold:** `1`

This ensures every alert automatically creates a Keep incident.

### Step 8: Upload the Workflow

1. Go to `http://<YOUR_VM_IP>:3000/workflows`
2. Upload or create the workflow from `examples/workflows/oneuptime.yml`
3. Link it to your configured Encarta On-Call provider

### Quick Reference

```bash
# Deploy on new VM (one command after cloning)
KEEP_HOST=<IP> docker compose -f docker-compose.encarta.yml up -d --build

# Stop
docker compose -f docker-compose.encarta.yml down

# View logs
docker compose -f docker-compose.encarta.yml logs -f

# Restart after IP change
docker compose -f docker-compose.encarta.yml down
KEEP_HOST=<NEW_IP> docker compose -f docker-compose.encarta.yml up -d
```

---

## Services

| Service | Image | Port | Description |
|---------|-------|------|-------------|
| `keep-frontend` | `encarta-oncall-ui:latest` | 3000 | Next.js UI with custom branding |
| `keep-backend` | `encarta-oncall-api:latest` | 8080 | FastAPI backend with Encarta On-Call provider |
| `keep-websocket-server` | `soketi:1.4-16-debian` | 6001 | WebSocket server for real-time events |

## Default Configuration

| Setting | Value |
|---------|-------|
| Auth | `NO_AUTH` (no authentication required) |
| Database | SQLite at `/state/db.sqlite3` |
| Secret Manager | File-based at `/state/` |
| Telemetry | PostHog and Sentry disabled |

State is persisted in the `./state/` directory on the host via a Docker volume mount.

---

## Environment Variables

Override these in `docker-compose.encarta.yml` or via a `.env` file as needed:

### Backend

| Variable | Default | Description |
|----------|---------|-------------|
| `AUTH_TYPE` | `NO_AUTH` | Authentication mode (`NO_AUTH`, `DB`, `KEYCLOAK`, etc.) |
| `DATABASE_CONNECTION_STRING` | `sqlite:////state/db.sqlite3` | Database URL |
| `SECRET_MANAGER_TYPE` | `FILE` | Where provider secrets are stored |
| `OPENAI_API_KEY` | _(empty)_ | Optional, for AI-powered features |

### Frontend

| Variable | Default | Description |
|----------|---------|-------------|
| `AUTH_TYPE` | `NO_AUTH` | Must match backend |
| `API_URL` | `http://keep-backend:8080` | Internal backend URL (container-to-container) |
| `NEXTAUTH_SECRET` | `secret` | Session encryption key (change in production) |
| `NEXT_PUBLIC_API_URL` | `http://${KEEP_HOST}:8080` | Client-side API URL (browser-accessible) |
| `NEXTAUTH_URL` | `http://${KEEP_HOST}:3000` | NextAuth callback URL (must match browser URL) |

### Host Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `KEEP_HOST` | `localhost` | The IP address or domain of the VM. **Set this when deploying remotely.** |

---

## Verification Checklist

After deployment, verify:

- [ ] UI loads at `http://<KEEP_HOST>:3000`
- [ ] API docs available at `http://<KEEP_HOST>:8080/docs`
- [ ] Provider list shows **"Encarta On-Call"** with the wheat logo
- [ ] Correlation rules page (`/rules`) loads without errors
- [ ] Workflows page shows the OneUptime Incident Creator and Resolver workflows
- [ ] Sending a test alert creates a Keep incident (via correlation rule)
- [ ] The incident triggers the workflow and creates an incident in OneUptime/Encarta

---

## Troubleshooting

### `npm ci` fails during UI build

The `package-lock.json` must be generated with the same Node version used in the Docker image (Node 20). If you modify `package.json`, regenerate the lockfile with:

```bash
docker run --rm -v "$(pwd)/keep-ui:/app" -w /app node:20-alpine npm install --package-lock-only
```

### Containers start but UI shows errors

Check container logs:

```bash
docker compose -f docker-compose.encarta.yml logs keep-frontend
docker compose -f docker-compose.encarta.yml logs keep-backend
```

### UI redirects to `localhost` instead of the VM IP

This happens when `KEEP_HOST` is not set. Fix it by restarting with the correct IP:

```bash
docker compose -f docker-compose.encarta.yml down
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.yml up -d
```

### Provider secrets not persisting

Ensure the `./state/` directory exists and is writable. Provider configurations (API keys, project IDs) are stored here by the file-based secret manager.

```bash
mkdir -p state && chmod 777 state
```
