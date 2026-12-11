# Business Requirements Document (BRD) for PluginDefinitions UI

## Document Control

| Field                           | Details                       |
| ------------------------------- | ----------------------------- |
| **Feature/Requirement Name**    | PluginDefinitions UI          |
| **Submitted By**                | Arturo Reuschenbach Puncernau |
| **Team**                        | UI Team                       |
| **Date**                        | 2026-12-08                    |
| **Priority**                    | [x] Medium                    |
| **Target Release Date/Quarter** | <!-- fill in -->              |
| **Status**                      | [x] Draft                     |

---

## 1. Summary

The Greenhouse UI currently has no way to discover or inspect PluginDefinitions. This feature extends the existing Greenhouse admin UI with a PluginDefinition list page (with filter/search) and a dedicated detail page, so Operators can understand what plugins are available in their Organization and access the relevant information — version, description, and documentation — without leaving the UI. It also adds clickable links from the existing PluginPreset and Plugin views to the new PluginDefinition detail page.

---

## 2. Business Justification

### Why does this need a UI implementation?

The existing Greenhouse UI exposes PluginPresets and Plugins but does not surface the PluginDefinitions that underlie them. When an Operator wants to understand what plugins are available to their Organization, or look up the description, version, or documentation for a PluginDefinition referenced by a PluginPreset or Plugin, there is currently no UI path — they must use `kubectl` or navigate the raw Kubernetes API directly. This is a gap in the existing UI that makes the platform harder to use and understand.

### Expected Impact

**If we implement this UI:**

- Operators can discover available plugins and their documentation without leaving the Greenhouse dashboard.
- The existing PluginPreset and Plugin views become more useful because the PluginDefinition name becomes a navigable link rather than opaque text.
- Onboarding new Operators is easier — the UI answers "what can I install?" directly.

**If we DON'T implement this UI:**

- Operators must use `kubectl get plugindefinitions -n <org>` or know where to look in the API to answer basic questions about available plugins.
- The PluginPreset/Plugin views remain incomplete — the PluginDefinition reference is a dead end.

---

## 3. Target Surface

- [x] Greenhouse

### Why this surface?

PluginDefinitions are a Greenhouse-native concept (CRDs in the `greenhouse.sap/v1alpha1` API group). The Greenhouse dashboard — a Juno application at `cloudoperators/juno apps/greenhouse` — is the correct and only surface. The new UI is a new route (`admin/plugin-definitions/`) within the existing admin section, alongside the existing `plugin-presets/` and `clusters/` routes. No separate app or plugin is required.

---

## 4. Out-of-Scope / Non-Goals

- **No write operations via the UI.** Creating, editing, or deleting PluginDefinitions is out of scope. This is a read-only view.
- **No Catalog management.** Managing PluginDefinitionCatalog sources (the `Catalog` CRD, which defines Git repository sources for PluginDefinitions) is out of scope for this feature.
- **No aggregated cluster deployment view in v1.** The optional "List of Clusters this PluginDefinition is deployed to with Ready state" is deferred to a later iteration.
- **No icon display.** The `spec.icon` field is not available for the PluginDefinitions in scope; icon display is deferred.
- **Exact column layout and visual design** are delegated to the UX expert and are not prescribed in this BRD.

---

## 5.1 User Stories

### Definitions

#### User personas

| Persona  | Description                                                                                                                  | Roles                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Operator | Any authenticated member of a Greenhouse Organization. All org members have identical read-only access to PluginDefinitions. | `organization:<orgName>` (baseline role, granted to all authenticated org members) |

#### Summary of UI functionality

Operators can browse a filterable/searchable list of PluginDefinitions available in their Organization, open a detail page for any PluginDefinition to see its description, version, and a link to its documentation, and navigate to a PluginDefinition detail directly from a PluginPreset or Plugin view.

---

### Story 1: Browse the list of available PluginDefinitions

**As an** Operator
**I want to** see a list of all PluginDefinitions available in my Greenhouse Organization, with the ability to filter or search
**So that** I can understand what plugins are available and quickly find a specific one

**Acceptance Criteria:**

- [ ] Display a list of all PluginDefinitions in the Organization's namespace
- [ ] Each row shows: Name, Version
- [ ] The list supports filter/search (exact filter dimensions — e.g. by name, by catalog label — to be determined by UX)
- [ ] Clicking a row navigates to the PluginDefinition detail page

**Notes:**
Description is not shown in the list view (too tight for a list column); it appears on the detail page only.

---

### Story 2: View PluginDefinition details

**As an** Operator
**I want to** open a dedicated detail page for a PluginDefinition
**So that** I can read its description, version, and find the link to its documentation

**Acceptance Criteria:**

- [ ] Detail page shows: Name, Version, Description
- [ ] If `spec.docsURL` is set, display a link to external documentation
- [ ] A YAML tab shows the raw PluginDefinition resource
- [ ] The page is reachable via a direct URL (`admin/plugin-definitions/:name`) and by clicking a row in the list

**Notes:**
`spec.docMarkDownUrl` is deprecated and should not be used; use `spec.docsURL` only.

---

### Story 3: Navigate to PluginDefinition from PluginPreset or Plugin

**As an** Operator
**I want to** click on the PluginDefinition name shown in a PluginPreset or Plugin view and be taken to the PluginDefinition detail page
**So that** I can quickly look up details about the underlying PluginDefinition without having to find it manually in the list

**Acceptance Criteria:**

- [ ] In the PluginPreset list and PluginPreset detail, the PluginDefinition name (currently plain text) becomes a clickable link to the PluginDefinition detail page
- [ ] In the Plugin list and Plugin detail, the PluginDefinition name (currently plain text) becomes a clickable link to the PluginDefinition detail page

**Notes:**
The affected components in the codebase are `PluginPresetsDataGrid/index.tsx` and `PluginPresetDetail/Overview/Details.tsx`. Equivalent Plugin components will need the same change.

---

## 5.2 Required User Actions

**Operator (all authenticated Organization members):**

- [ ] Browse the PluginDefinition list
- [ ] Filter or search the PluginDefinition list
- [ ] Open a PluginDefinition detail page from the list
- [ ] View the raw YAML of a PluginDefinition
- [ ] Follow the external documentation link from a PluginDefinition detail page
- [ ] Navigate to a PluginDefinition detail page from a PluginPreset view
- [ ] Navigate to a PluginDefinition detail page from a Plugin view

---

## 6. Release Scope & Prioritization

The v1 release is a focused read-only extension of the existing Greenhouse admin UI. It delivers real value on its own — Operators gain discoverability of available plugins and navigability between related resources — and future iterations can build on it.

**In scope for v1:**

- [ ] PluginDefinition list page (Name, Version columns; filter/search)
- [ ] PluginDefinition detail page (Name, Version, Description, DocsURL link, YAML tab)
- [ ] Clickable PluginDefinition links in the PluginPreset list and detail
- [ ] Clickable PluginDefinition links in the Plugin list and detail

**Deferred to later iterations:**

- Aggregated cluster deployment list with Ready state (requires cross-resource query over Plugins)
- Icon display (`spec.icon`)
- Filters by PluginDefinitionCatalog, `ownedBy`, Tag (from the original issue — the specific filter dimensions are TBD with UX)

---

## 7. API Information

### Details

The `PluginDefinition` resource is a Kubernetes CRD defined in the `cloudoperators/greenhouse` repository. All field definitions live in the repo — there is no separate external API service.

| Resource                                  | Link                                                                                                                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Human-readable reference                  | https://github.com/cloudoperators/greenhouse/blob/main/docs/reference/components/plugindefinition.md                                                                                  |
| CRD YAML (authoritative OpenAPIv3 schema) | https://github.com/cloudoperators/greenhouse/blob/main/charts/manager/crds/greenhouse.sap_plugindefinitions.yaml                                                                      |
| Go types                                  | https://github.com/cloudoperators/greenhouse/blob/main/api/v1alpha1/plugindefinition_types.go                                                                                         |
| **API stable?**                           | `greenhouse.sap/v1alpha1` — not formally stable, but core fields (displayName, description, version, docsURL) are production-stable in practice. No v1 promotion timeline documented. |
| **API available in QA**                   | Yes — via local KinD (`make setup`). No shared staging endpoint documented publicly.                                                                                                  |

**API group/version:** `greenhouse.sap/v1alpha1`
**Resource:** `plugindefinitions` (shortName: `pd`), scope: `Namespaced`
**List endpoint:** `GET /apis/greenhouse.sap/v1alpha1/namespaces/{organization}/plugindefinitions`

**Key spec fields consumed by the UI:**

| Field                                                           | Type   | Notes                                                        |
| --------------------------------------------------------------- | ------ | ------------------------------------------------------------ |
| `spec.displayName`                                              | string | Human-readable name; falls back to `metadata.name` if absent |
| `spec.description`                                              | string | Shown on detail page                                         |
| `spec.version`                                                  | string | Required; shown in list and detail                           |
| `spec.docsURL`                                                  | string | Link to external documentation; shown on detail page         |
| `spec.icon`                                                     | string | Juno icon name (camelCase) or public `.png` URL — deferred   |
| `spec.weight`                                                   | int32  | Display order; use for list sorting if applicable            |
| `metadata.labels["greenhouse.sap/catalog"]`                     | string | Catalog membership — available for filtering                 |
| `status.statusConditions.conditions[?(@.type=="Ready")].status` | string | Ready state                                                  |

`spec.docMarkDownUrl` is deprecated — do not use.

**TypeScript types** are already generated in `apps/greenhouse/src/components/admin/types/schema.d.ts`.

### Authentication Mode

Authentication is handled transparently by the Greenhouse platform before any UI view is displayed. The PluginDefinitions UI requires no additional auth wiring beyond what is already in place for all other Greenhouse admin routes.

### Rate Limits / Throttling

No Greenhouse-specific rate limits. Standard Kubernetes API server rate limiting applies. The UI uses a list+watch (informer) pattern — no polling — consistent with existing routes in the app.

### Error Response Shape

Standard Kubernetes API error format:

```json
{
  "kind": "Status",
  "apiVersion": "v1",
  "reason": "Forbidden",
  "message": "plugindefinitions is forbidden: ...",
  "code": 403
}
```

HTTP status codes used: 400, 401, 403, 404, 409, 422, 429, 500. The UI should handle 403 gracefully with an error state (the most likely error for unauthenticated or out-of-org users).

### Dev Environment

| Property                      | Value                                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Setup command**             | `make setup` (in `cloudoperators/greenhouse` repo)                                                       |
| **Dashboard URL**             | http://demo.dashboard.localhost:5001 (after port-forward)                                                |
| **CORS proxy port-forward**   | `kubectl port-forward svc/greenhouse-cors-proxy 9090:80 -n greenhouse`                                   |
| **Dashboard port-forward**    | `kubectl port-forward svc/greenhouse-dashboard 5001:80 -n greenhouse`                                    |
| **appProps for local UI dev** | `kubectl get cm greenhouse-dashboard-app-props -n greenhouse -o=json \| jq -r '.data.["appProps.json"]'` |
| **Full local dev guide**      | https://github.com/cloudoperators/greenhouse/blob/main/docs/contribute/local-dev.md                      |
| **Shared staging endpoint**   | ⚠️ Not documented publicly — confirm with platform team                                                  |

Prerequisites: docker, KinD, kubectl, helm, yq ≥ v4.34.1.

---

## 8. Non-Functional Requirements

### Authentication & Authorization

**Auth stack:** Greenhouse IDProxy (Dex) — OIDC. Each Organization configures its own OIDC Identity Provider; Dex acts as the broker.

**Required roles:**

| Role                      | `plugindefinitions` permissions                   | Who has it                               |
| ------------------------- | ------------------------------------------------- | ---------------------------------------- |
| `OrganizationMember`      | `get, list, watch`                                | All authenticated org members (baseline) |
| `OrganizationPluginAdmin` | `get, list, watch, create, update, patch, delete` | Explicitly assigned plugin admins        |
| `OrganizationAdmin`       | Full (superset of plugin-admin)                   | Org administrators                       |

Source: [`internal/rbac/role.go`](https://github.com/cloudoperators/greenhouse/blob/main/internal/rbac/role.go)

**Scope:** Organization namespace (Namespaced resource).

**Who is explicitly denied:** Unauthenticated users; users who are not members of the Organization. The UI should display a graceful error state on a Kubernetes 403 response.

**This UI is read-only.** No write operations are exposed, so the distinction between Member and Admin roles has no practical effect on the PluginDefinitions UI.

### Dependencies on Other Teams or Services

No blocking dependencies. No cross-team approvals required.

---

## 9. Rollout & Support

### Rollout Strategy

- [x] All-at-once — ship when ready, no feature flag, no staged rollout.

### Who needs to be informed before go-live?

No specific stakeholder communication required beyond normal release notes.
