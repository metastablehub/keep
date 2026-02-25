# Keep Branding Audit

A comprehensive inventory of all brand name mentions, logo usage, and external URLs across the Keep UI (`keep-ui/`).

---

## 1. "Keep" Brand Name Mentions in the UI

### 1.1 Page Titles / Metadata

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `app/(signin)/layout.tsx` | 4 | `"Keep"` | Sign-in page `<title>` |
| `app/(signin)/layout.tsx` | 5 | `"The open-source alert management and AIOps platform"` | Meta description |
| `app/(keep)/page.tsx` | 4 | `"Keep"` | Main dashboard `<title>` |
| `app/(keep)/workflows/page.tsx` | 28–29 | `"Keep - Workflows"` / `"Automate your workflows with Keep."` | Workflows page title & description |
| `app/(keep)/workflows/builder/page.tsx` | 21 | `"Keep - Workflow Builder"` | Workflow builder title |
| `app/(keep)/workflows/builder/[workflowId]/page.tsx` | 30 | `"Keep - Workflow Builder"` | Workflow builder (edit) title |
| `app/(keep)/workflows/[workflow_id]/page.tsx` | 14 | `"Keep - Workflow Executions"` | Workflow executions title |
| `app/(keep)/workflows/[workflow_id]/runs/[workflow_execution_id]/page.tsx` | 19 | `"Keep - Workflow Execution Results"` | Execution results title |
| `app/(keep)/workflows/[workflow_id]/workflow-sync-status.tsx` | 103 | `` `${workflowName} - Workflow Results - Keep` `` | Dynamic document.title |
| `app/(keep)/topology/page.tsx` | 9 | `"Keep - Service Topology"` | Topology page title |
| `app/(keep)/settings/page.tsx` | 13–14 | `"Keep - Settings"` / `"Configure your Keep."` | Settings title & description |
| `app/(keep)/rules/page.tsx` | 8 | `"Keep - Correlation rules"` | Correlation rules title |
| `app/(keep)/providers/page.tsx` | 11–12 | `"Keep - Providers"` / `"Connect providers to Keep to make your alerts better."` | Providers title & description |
| `app/(keep)/notifications-hub/page.tsx` | 12 | `"Keep - Notifications Hub"` | Notifications hub title |
| `app/(keep)/mapping/page.tsx` | 8 | `"Keep - Event Mapping"` | Event mapping title |
| `app/(keep)/maintenance/page.tsx` | 8 | `"Keep - Maintenance Rules Management"` | Maintenance rules title |
| `app/(keep)/incidents/page.tsx` | 30 | `"Keep - Incidents"` | Incidents page title |
| `app/(keep)/incidents/[id]/workflows/page.tsx` | 25 | `` `Keep — ${incidentName} — Workflows` `` | Incident workflows title |
| `app/(keep)/incidents/[id]/topology/page.tsx` | 56 | `` `Keep — ${incidentName} — Topology` `` | Incident topology title |
| `app/(keep)/incidents/[id]/timeline/page.tsx` | 25 | `` `Keep — ${incidentName} — Timeline` `` | Incident timeline title |
| `app/(keep)/incidents/[id]/alerts/page.tsx` | 25 | `` `Keep — ${incidentName} — Alerts` `` | Incident alerts title |
| `app/(keep)/incidents/[id]/activity/page.tsx` | 29 | `` `Keep — ${incidentName} — Activity` `` | Incident activity title |
| `app/(keep)/extraction/page.tsx` | 8 | `"Keep - Event Extraction"` | Event extraction title |
| `app/(keep)/deduplication/page.tsx` | 8 | `"Keep - Deduplication Rules"` | Deduplication rules title |
| `app/(keep)/dashboard/[id]/page.tsx` | 8 | `"Keep - Dashboards"` | Dashboards title |
| `app/(keep)/alerts/[id]/page.tsx` | 18 | `"Keep - Alerts"` | Alert detail title |
| `app/(keep)/ai/page.tsx` | 8 | `"Keep - AI Correlation"` | AI correlation title |
| `app/(health)/health/page.tsx` | 5 | `"Keep – Check your alerts quality"` | Health page title |

### 1.2 Alt Text on Images

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `app/not-authorized.tsx` | 31 | `alt="Keep"` | Logo on not-authorized page |
| `app/(keep)/not-found.tsx` | 23 | `alt="Keep"` | Logo on 404 page |
| `app/(keep)/incidents/[id]/not-found.tsx` | 25 | `alt="Keep"` | Logo on incident 404 page |
| `app/(signin)/layout.tsx` | 21 | `alt="Keep Logo"` | Logo on sign-in page |
| `app/(signin)/mobile/page.tsx` | 16 | `alt="Keep Logo"` | Logo on mobile sign-in |
| `components/navbar/Search.tsx` | 364, 407 | `alt="Keep Logo"` | Logo in navbar/search |
| `shared/ui/KeepLogoError/KeepLogoError.tsx` | 87, 102, 117 | `alt="Keep Logo"` | Logo in error component |
| `components/banners/BannerBase.tsx` | 24 | `alt="Keep Logo"` | Logo in banner |
| `features/alerts/alert-detail-sidebar/ui/alert-timeline.tsx` | 51 | `alt="Keep Logo"` | Logo in alert timeline |
| `entities/workflows/lib/ui-utils.tsx` | 14, 23 | `alt="Keep Incident"` / `alt="Keep Alert"` | Icons for incident/alert |

### 1.3 Navigation / Header Text

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `app/(signin)/layout.tsx` | 28 | `Keep` | Brand name next to logo on sign-in |
| `components/navbar/Search.tsx` | 366, 409 | `Keep` | Brand name in navbar |
| `components/navbar/Search.tsx` | 112, 118, 124 | `"Keep Docs"` / `"Keep Source code"` / `"Keep Twitter"` | Search menu items |
| `app/(keep)/settings/layout.tsx` | 9 | `"Setup and configure Keep"` | Settings layout subtitle |

### 1.4 Tooltips / Placeholders / Form Labels

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `app/(keep)/rules/CorrelationSidebar/CorrelationForm.tsx` | 91 | `"When the first alert arrives, Keep calculates the timespan..."` | Tooltip for correlation timespan |
| `app/(keep)/rules/CorrelationSidebar/CorrelationForm.tsx` | 141 | `"Use Keep's expressions to create the incident name..."` | Placeholder for incident name field |
| `app/(keep)/workflows/[workflow_id]/workflow-sync-status.tsx` | 55, 68 | `"Saved to Keep"` / `"to Keep"` | Tooltip for sync status |
| `app/(keep)/providers/provider-form.tsx` | 578 | `"Whether to install Keep as a webhook integration..."` | Tooltip for webhook install |
| `app/(keep)/providers/provider-form.tsx` | 598, 653, 678 | `"Whether Keep should try to pull alerts automatically..."` | Tooltips for pull alerts |
| `features/alerts/alert-assign-ticket/ui/alert-assign-ticket-modal.tsx` | 173 | `"Select a Ticketing provider... Keep will use the selected provider..."` | Tooltip for ticketing provider |

### 1.5 Error Messages / Notifications / Banners

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `shared/api/KeepApiError.ts` | 43 | `"Check if the Keep backend is running and API_URL is correct."` | API health error message |
| `components/banners/read-only-banner.tsx` | 8 | `"Keep is in read-only mode."` | Read-only banner |
| `features/alerts/alert-create-incident-ai/ui/alert-create-incident-ai-modal.tsx` | 144 | `"Keep backend is not initialized with an AI model..."` | AI model error |
| `features/alerts/alert-create-incident-ai/ui/alert-create-incident-ai-modal.tsx` | 408 | `"...Keep currently supports only 50 alerts..."` | Alert limit message |
| `app/(keep)/settings/auth/users-settings.tsx` | 135 | `"Users are managed externally and cannot be created from Keep"` | Users settings message |
| `app/(keep)/settings/auth/api-key-settings.tsx` | 116 | `"API Key creation is disabled because Keep is running in NO_AUTH mode."` | API key settings |

### 1.6 Other UI Copy

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `features/incidents/incident-list/ui/incident-list.tsx` | 305 | `"Possible problems predicted by Keep AI & Correlation Rules"` | Incident list heading |
| `features/alerts/change-alert-table-theme/ui/AlertTableThemeSelection.tsx` | 38, 74 | `"Keep"` | Theme option label |
| `app/(keep)/deduplication/DeduplicationTable.tsx` | 167 | `"Keep"` | Deduplication action label |
| `app/(keep)/deduplication/DeduplicationSidebar.tsx` | 81 | `{ name: "Keep" }` | Deduplication rule option |
| `app/(keep)/workflows/upload-workflows-modal.tsx` | 156, 183 | `"Or just try some from Keep examples:"` / `"Keep GitHub repo"` | Upload modal |
| `features/alerts/alert-detail-sidebar/lib/alertSidebarFields.tsx` | 151 | `"instances in Keep. Each provider declares the fields fingerprints"` | Alert sidebar description |
| `auth.config.ts` | 182, 211, 215 | `"Keep"` / `"Tenant of Keep"` / `"Tenant of another Keep"` | Auth tenant names (shown in UI) |

### 1.7 AI / Workflow Templates

| File | Line(s) | Text | Context |
|------|---------|------|---------|
| `features/workflows/ai-assistant/lib/constants.ts` | 2 | `"You are a workflow builder assistant for Keep Platform..."` | AI assistant system prompt |
| `features/workflows/ai-assistant/lib/constants.ts` | 191, 207 | `"This ticket was created by Keep..."` / `"(created by Keep)"` | Default ticket templates |

---

## 2. Logo Usage

### 2.1 Logo Image Files

| File | Type | Notes |
|------|------|-------|
| `keep-ui/keep.png` | PNG | Main Keep logo at project root |
| `keep-ui/public/keep.svg` | SVG | Primary vector logo |
| `keep-ui/public/keep_big.svg` | SVG | Larger variant for sign-in |
| `keep-ui/public/icons/keep-icon.png` | PNG | Small icon (system user avatar) |
| `keep-ui/public/keep-success.png` | PNG | Success state favicon |
| `keep-ui/public/keep-failure.png` | PNG | Failure state favicon |
| `keep-ui/public/keep-pending.png` | PNG | Pending state favicon |
| `keep-ui/public/favicon.ico` | ICO | Default favicon |

### 2.2 Logo Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `KeepLogoError` | `shared/ui/KeepLogoError/KeepLogoError.tsx` | Error screen with RGB glitch-style logo |
| `KeepLoader` | `shared/ui/KeepLoader/KeepLoader.tsx` | Loading screen with bouncing logo |

### 2.3 Logo Sizes and Variants Used

| Variant | Size | Source File | Usage Location |
|---------|------|-------------|----------------|
| Badge icon | 16×16 | `/keep.png` | `entities/workflows/lib/ui-utils.tsx` |
| Banner | 20×20 | `keep.png` | `components/banners/BannerBase.tsx` |
| Navbar | ~28px (w-7) | `keep.png` | `components/navbar/Search.tsx` |
| Workflow node | 32×32 | `/keep.png` | `features/workflows/builder/ui/WorkflowNode.tsx` |
| Workflow graph | 40×40 | `/keep.svg` | `app/(keep)/workflows/workflow-graph.tsx` |
| Sign-in | 48×48 | `/keep_big.svg` | `app/(signin)/layout.tsx` |
| Provider diagram | 55×64 | `/keep.png` | `app/(keep)/providers/provider-form.tsx` |
| Mobile sign-in | 128×128 | CDN (external) | `app/(signin)/mobile/page.tsx` |
| Error/404 pages | 150×150 | `/keep.svg` | `app/not-authorized.tsx`, `app/(keep)/not-found.tsx`, `app/(keep)/incidents/[id]/not-found.tsx` |
| Loading screen | 200×200 | `/keep.svg` | `shared/ui/KeepLoader/KeepLoader.tsx` |

### 2.4 Detailed Logo References in Code

#### Navbar (`components/navbar/Search.tsx`)
- **Line 33**: `import KeepPng from "../../keep.png"`
- **Line 364**: `<Image className="w-7" src={KeepPng} alt="Keep Logo" />` — small logo in search popover
- **Line 407**: Same logo in non-popover variant
- **Lines 345–376**: Tenant logo logic (`tenantLogoUrl` / `hasTenantLogo`)

#### Banner (`components/banners/BannerBase.tsx`)
- **Line 5**: `import KeepPng from "../../keep.png"`
- **Lines 22–27**: `<Image src={KeepPng} alt="Keep Logo" width={20} height={20} />`

#### Error Screen (`shared/ui/KeepLogoError/KeepLogoError.tsx`)
- **Lines 86, 101, 116**: `<Image src="/keep.svg" alt="Keep Logo" />` — three instances for RGB glitch effect

#### Loading Screen (`shared/ui/KeepLoader/KeepLoader.tsx`)
- **Lines 24–28**: `<Image src="/keep.svg" alt="loading" width={200} height={200} />` — large bouncing logo

#### Sign-in (`app/(signin)/layout.tsx`)
- **Lines 19–26**: `<Image src="/keep_big.svg" alt="Keep Logo" width={48} height={48} />`

#### Mobile Sign-in (`app/(signin)/mobile/page.tsx`)
- **Lines 14–21**: `<Image src="https://cdn.prod.website-files.com/..." alt="Keep Logo" width={128} height={128} />` — uses external CDN

#### Error / Not-Found Pages
- `app/not-authorized.tsx` line 31: `<Image src="/keep.svg" alt="Keep" width={150} height={150} />`
- `app/(keep)/not-found.tsx` line 23: same
- `app/(keep)/incidents/[id]/not-found.tsx` line 25: same

#### Favicon Logic (`shared/ui/utils/favicon.ts`)
- **Lines 1–21**: `setFavicon()` switches between `/keep-success.png`, `/keep-failure.png`, `/keep-pending.png`, `/favicon.ico`
- Called from `features/workflow-execution-results/ui/WorkflowExecutionResults.tsx` (lines 19, 105)

#### Provider Forms
- `app/(keep)/providers/provider-form.tsx` lines 782–788: `<Image src="/keep.png" width={55} height={64} />`
- `app/(keep)/providers/provider-semi-automated.tsx` lines 66–71: same diagram

#### Workflow Builder
- `features/workflows/builder/ui/WorkflowToolbox.tsx` lines 65–66, 127: `IconUrlProvider` returns `/keep.png` as fallback
- `features/workflows/builder/ui/WorkflowNode.tsx` lines 50–52, 202, 265: `<Image>` with `/keep.png` fallback
- `features/workflows/ai-assistant/ui/StepPreview.tsx` lines 15–17: same `IconUrlProvider` logic
- `app/(keep)/workflows/workflow-graph.tsx` lines 168–174: `<Image src="/keep.svg" width={40} height={40} />`

#### Workflow Entities
- `entities/workflows/ui/TriggerIcon.tsx` lines 40, 50: `<DynamicImageProviderIcon src="/keep.png" />`
- `entities/workflows/ui/NodeTriggerIcon.tsx` lines 32, 37: same
- `entities/workflows/lib/ui-utils.tsx` lines 9–10, 18–19: `KeepAlertIcon`, `KeepIncidentIcon` using `/keep.png` (16×16)

#### Alert History & Timeline
- `features/alerts/alert-history/ui/alert-history-modal.tsx` lines 65–70: `<Image src="/keep.svg" />` — loading state
- `features/alerts/alert-detail-sidebar/ui/alert-timeline.tsx` lines 49–51: `<DynamicImageProviderIcon src="/icons/keep-icon.png" />` — system user avatar

#### Middleware (`middleware.ts`)
- **Lines 100–112**: Static asset matcher excludes `keep_big.svg`, `keep.svg`, `gnip.webp`, `favicon.ico`, `icons`

#### Tenant Logo Support
- `types/auth.d.ts` lines 30, 44: `tenant_logo_url?: string`
- `auth.config.ts` lines 398, 406, 412–415: `tenant_logo_url` handling

---

## 3. External URLs and Documentation Links

### 3.1 Keep Documentation (`docs.keephq.dev`)

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `components/navbar/UserInfo.tsx` | 37 | `https://docs.keephq.dev` | Default docs URL (from `KEEP_DOCS_URL`) |
| `components/navbar/Search.tsx` | 102 | `https://docs.keephq.dev` | Default docs URL for search |
| `shared/lib/server/getConfig.ts` | 81 | `https://docs.keephq.dev` | Server config default |
| `features/presets/presets-manager/ui/alerts-rules-builder.tsx` | 397 | `https://docs.keephq.dev` | Documentation link in help |
| `features/alerts/alert-detail-sidebar/lib/alertSidebarFields.tsx` | 155 | `https://docs.keephq.dev` | Fallback docs URL |
| `app/(keep)/workflows/noworkflows.tsx` | 17 | `https://docs.keephq.dev` | Empty state docs link |
| `app/(keep)/workflows/[workflow_id]/workflow-detail-page.tsx` | 70 | `https://docs.keephq.dev` | Workflow detail docs |
| `app/(keep)/settings/settings.client.tsx` | 63 | `https://docs.keephq.dev` | Settings docs link |
| `app/(keep)/rules/CorrelationSidebar/CorrelationSidebarBody.tsx` | 132 | `https://docs.keephq.dev` | Correlation docs link |
| `app/(keep)/providers/provider-logs.tsx` | 44 | `https://docs.keephq.dev` | Provider logs docs |
| `app/(keep)/providers/provider-form.tsx` | 614 | `https://docs.keephq.dev` | Provider form docs |
| `app/(keep)/providers/provider-form.tsx` | 739 | `http://docs.keephq.dev` | Provider form docs (**Note: uses `http` instead of `https`**) |
| `app/(keep)/providers/page.client.tsx` | 32, 58 | `https://docs.keephq.dev` | Provider page docs |
| `app/(keep)/extraction/extractions-table.tsx` | 105 | `https://docs.keephq.dev` | Extraction docs |
| `app/(keep)/extraction/create-or-update-extraction-rule.tsx` | 191, 239 | `https://docs.keephq.dev` | Extraction rule docs |
| `app/(keep)/deduplication/DeduplicationSidebar.tsx` | 228 | `https://docs.keephq.dev` | Deduplication docs |

**Inconsistency found:**

| File | Line | URL | Issue |
|------|------|-----|-------|
| `features/workflows/builder/ui/Editor/TriggerEditor.tsx` | 30 | `https://docs.keep.dev` | Uses `docs.keep.dev` instead of `docs.keephq.dev` |

### 3.2 Slack / Contact Links

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `components/navbar/UserInfo.tsx` | 82 | `https://slack.keephq.dev/` | User menu "Contact us" |
| `shared/lib/server/getConfig.ts` | 83 | `https://slack.keephq.dev/` | Default `KEEP_CONTACT_US_URL` |
| `shared/ui/ErrorComponent/ErrorComponent.tsx` | 33 | `https://slack.keephq.dev/` | Error page contact link |
| `features/workflows/ai-assistant/ui/WorkflowBuilderChatSafe.tsx` | 43 | `https://slack.keephq.dev/` | AI assistant error state |
| `app/not-authorized.tsx` | 23 | `https://slack.keephq.dev/` | Not-authorized page |
| `app/(keep)/workflows/noworkflows.tsx` | 31 | `https://slack.keephq.dev` | Empty workflows state |
| `app/(keep)/not-found.tsx` | 16 | `https://slack.keephq.dev/` | 404 page |
| `app/(keep)/incidents/[id]/not-found.tsx` | 18 | `https://slack.keephq.dev/` | Incident 404 page |
| `app/(keep)/providers/provider-form.tsx` | 748 | `https://getkeep.slack.com/join/shared_invite/...` | "Slack Community" in provider form |

### 3.3 GitHub Links

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `components/navbar/Search.tsx` | 120 | `https://github.com/keephq/keep` | Search result link |
| `components/banners/BannerBase.tsx` | 40, 43 | `https://www.github.com/keephq/keep` | Banner CTA (star / open repo) |
| `app/(signin)/mobile/GithubButton.tsx` | 13 | `https://github.com/keephq/keep` | Mobile sign-in button |
| `app/(keep)/workflows/upload-workflows-modal.tsx` | 180 | `https://github.com/keephq/keep/tree/main/examples/workflows` | Workflow examples link |

### 3.4 Keep Website / Marketing

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `shared/ui/utils/showErrorToast.tsx` | 29 | `https://keephq.dev` | Error toast link |
| `components/banners/BannerBase.tsx` | 57, 60 | `https://www.keephq.dev/meet-keep` | Banner "Meet Keep" CTA |
| `app/(keep)/ai/ai-plugins.tsx` | 128 | `https://www.keephq.dev/meet-keep` | AI plugins section link |

### 3.5 Social Media

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `components/navbar/Search.tsx` | 126 | `https://twitter.com/keepalerting` | Search result — Keep Twitter |
| `app/(keep)/workflows/[workflow_id]/workflow-detail-page.tsx` | 123 | `https://www.youtube.com/@keepalerting` | YouTube link in workflow detail |

### 3.6 Third-Party Documentation

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `app/(keep)/extraction/extractions-table.tsx` | 86 | `https://docs.python.org/3.11/library/re.html#match-objects` | Python regex docs link |
| `app/(keep)/extraction/create-or-update-extraction-rule.tsx` | 216 | `https://docs.python.org/3.11/library/re.html#match-objects` | Python regex docs link |

### 3.7 External Services / APIs (User-Facing)

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `widgets/alerts-table/ui/alert-assignee.tsx` | 42 | `https://ui-avatars.com/api/?name=...` | Avatar fallback service |
| `app/(signin)/mobile/page.tsx` | 15 | `https://cdn.prod.website-files.com/...` | Mobile sign-in logo from CDN |
| `app/(health)/health/modal.tsx` | 145 | `https://platform.keephq.dev/providers` | Health modal "Add provider" link |

### 3.8 CDN / Infrastructure (User-Facing)

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `shared/ui/MonacoYAMLEditor/editor.client.turbopack.tsx` | 14 | `https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs` | Monaco editor CDN loader |

### 3.9 Schema / Example URLs

| File | Line(s) | URL | Context |
|------|---------|-----|---------|
| `entities/workflows/model/yaml.schema.ts` | 54 | `https://tenantname.us.auth0.com` | Auth0 provider example in schema |
| `entities/workflows/model/yaml.schema.ts` | 62 | `https://manage.auth0.com/dashboard/us/YOUR_ACCOUNT/apis/management/explorer` | Auth0 management example |
| `app/(keep)/incidents/[id]/link-ticket-modal.tsx` | 258 | `https://company.atlassian.net/browse/PROJ-123` | Placeholder in ticket URL input |
| `app/(keep)/dashboard/widget-types/preset/preset-widget-form.tsx` | 250 | `https://example.com` | Placeholder for preset link field |

---

## Notes & Observations

1. **Inconsistent docs URL**: `TriggerEditor.tsx` uses `docs.keep.dev` while all other files use `docs.keephq.dev`.
2. **HTTP vs HTTPS**: `provider-form.tsx` line 739 uses `http://docs.keephq.dev` instead of `https://`.
3. **External CDN for logo**: The mobile sign-in page loads the Keep logo from `cdn.prod.website-files.com` instead of a local asset.
4. **Two Slack domains**: Both `slack.keephq.dev` (redirect) and `getkeep.slack.com` (direct invite) are used.
5. **GitHub URL variant**: `BannerBase.tsx` uses `www.github.com` while others use `github.com`.
6. **Configurable URLs**: Docs URL (`KEEP_DOCS_URL`) and Contact URL (`KEEP_CONTACT_US_URL`) are configurable via server config, with hardcoded defaults in multiple places.
7. **Tenant logo support**: The app supports custom tenant logos via `tenant_logo_url`, displayed alongside the Keep logo in the navbar.

All file paths are relative to `keep-ui/` unless otherwise noted.
