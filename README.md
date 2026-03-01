# Encarta On-Call — Custom Keep Deployment

A customized [Keep HQ](https://keephq.dev) deployment with **Encarta On-Call** (OneUptime) integration for incident management.

---

## Quick Start (Any VM, ~2 Minutes)

### Prerequisites

- Docker Engine (v20+) and Docker Compose (v2+)
- Ports **3000**, **8080**, **6001** open in your firewall

### Step 1: Clone

```bash
git clone https://github.com/metastablehub/keep.git && cd keep
git checkout workflow-updates
```

### Step 2: Create state directory

```bash
mkdir -p state && chown 1000:1000 state
```

### Step 3: Find your VM's IP

```bash
curl -s ifconfig.me
```

### Step 4: Start
**Sign in to your GHCR account:**

```bash
export GHCR_USERNAME=metastablehub
export GHCR_TOKEN=<<your_PAT>>
echo <<your_PAT>> | docker login ghcr.io -u metastablehub --password-stdin
```
**Option A — Pull pre-built images (fastest, no build needed):**

```bash
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.pull.yml up -d
```

**Option B — Build from source:**

```bash
KEEP_HOST=<YOUR_VM_IP> docker compose -f docker-compose.encarta.yml up -d --build
```

### Done!

- **UI:** `http://<YOUR_VM_IP>:3000`
- **API Docs:** `http://<YOUR_VM_IP>:8080/docs`

---

## What's Included

| Component | Description |
|-----------|-------------|
| **Encarta On-Call Provider** | OneUptime rebranded with custom name and wheat logo |
| **Incident Workflow** | Auto-sends Keep incidents to OneUptime for on-call paging |
| **Incident Resolver** | Auto-resolves OneUptime incidents when resolved in Keep |
| **Correlation Rule** | Every alert (any severity) becomes a Keep incident |
| **UI Fix** | CorrelationForm Select.Item bug fix |
| **Docker Deployment** | One-command portable deployment with `KEEP_HOST` variable |

## Container Images

Pre-built images are published to GitHub Container Registry:

```
ghcr.io/metastablehub/encarta-oncall-api:latest
ghcr.io/metastablehub/encarta-oncall-ui:latest
```

## Post-Deploy Setup

1. Go to **Providers** → configure **Encarta On-Call** with your OneUptime API key and project ID
2. Go to **Correlations** → create a rule with CEL expression `true` (all alerts become incidents)
3. Go to **Workflows** → upload `examples/workflows/oneuptime.yml`

## Full Documentation

See [Docker.md](Docker.md) for the complete deployment guide, architecture diagram, environment variables, and troubleshooting.

## Stopping / Restarting

```bash
# Stop
docker compose -f docker-compose.encarta.pull.yml down

# Restart on a different IP
KEEP_HOST=<NEW_IP> docker compose -f docker-compose.encarta.pull.yml up -d
```
