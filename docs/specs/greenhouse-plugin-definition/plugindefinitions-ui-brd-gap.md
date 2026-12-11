# BRD Gap Report: PluginDefinitions UI

Generated: 2026-12-08
Input source: GitHub issue cloudoperators/greenhouse#1999

---

## Coverage Summary

| #   | Section                        | Status | What was provided                                                                    | What is missing                                                                                                                    |
| --- | ------------------------------ | :----: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Doc | Document Control               |   ⚠️   | Priority (Medium), author (uwe-mayer)                                                | Team name, target release date/quarter, status                                                                                     |
| 1   | Summary                        |   ⚠️   | "Display overview and details of available PluginDefinitions"                        | No explicit "why" (business motivation); 1–2 sentences of context missing                                                          |
| 2   | Business Justification         |   ❌   | —                                                                                    | No "why a UI?", no expected impact (if/if-not)                                                                                     |
| 3   | Target Surface                 |   ⚠️   | Implicitly Greenhouse (PluginDefinitions are a Greenhouse concept)                   | No explicit surface selection or rationale stated                                                                                  |
| 4   | Out-of-Scope / Non-Goals       |   ⚠️   | Filters deferred to "later iteration"; PD detail "TBD might be condensed to list"    | No explicit non-goals list; boundary with adjacent features not stated                                                             |
| 5.1 | User Stories                   |   ⚠️   | One user story ("As an Operator I want to understand…"); list + detail ACs sketched  | No personas defined; "So that" is thin; detail-view story incomplete; jump-off stories for PluginPreset/Plugin not fully specified |
| 5.2 | Required User Actions          |   ⚠️   | List view browsing, detail view, jump-off to docs, jump-off from PluginPreset/Plugin | No per-persona breakdown; write/edit/delete actions not addressed                                                                  |
| 6   | Release Scope & Prioritization |   ⚠️   | Some items flagged "(later iteration)" and "(optional)"                              | No explicit v1 scope named vs deferred; sequencing not stated                                                                      |
| 7   | API – Docs & Spec              |   ✅   | CRD YAML, Go types, reference doc — all in repo                                      | —                                                                                                                                  |
| 7   | API – Stability & QA           |   ✅   | `v1alpha1`; core fields production-stable; local KinD available                      | —                                                                                                                                  |
| 7   | API – Auth mode                |   ✅   | Greenhouse handles auth transparently for all UI routes                              | —                                                                                                                                  |
| 7   | API – Rate limits              |   ✅   | Standard k8s limits; informer/watch pattern — no polling                             | —                                                                                                                                  |
| 7   | API – Error shape              |   ✅   | Standard k8s `Status` error body                                                     | —                                                                                                                                  |
| 7   | API – Dev environment          |   ✅   | Local KinD via `make setup`; full guide in repo                                      | —                                                                                                                                  |
| 7   | Service Catalog                |   ✅   | N/A — Greenhouse surface, not OpenStack                                              | (skippable)                                                                                                                        |
| 8   | NFRs – Auth & Authorization    |   ❌   | —                                                                                    | Auth stack for Greenhouse, required roles, scope, who is denied                                                                    |
| 8   | NFRs – Dependencies            |   ❌   | —                                                                                    | Blocking services, cross-team approvals, timelines                                                                                 |
| 9   | Rollout & Support              |   ❌   | —                                                                                    | Rollout strategy, stakeholder comms                                                                                                |

---

## Questions to Resolve

> All questions have been answered. The completed BRD is at `output/plugindefinitions-ui-brd.md`.

### ⚠️ Important — resolved

| ID   | Section                                | Resolution                                                                                                                                       |
| ---- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q-I1 | §1–2 Summary / Business Justification  | No UI exists today; Operators must use kubectl to discover available plugins                                                                     |
| Q-I2 | §3 Target Surface                      | Greenhouse Juno app (`apps/greenhouse`); new `admin/plugin-definitions/` route                                                                   |
| Q-I3 | §5.1 Personas                          | No persona distinction; single Operator persona (all authenticated org members)                                                                  |
| Q-I4 | §5.1 Detail View                       | Separate detail page (`admin/plugin-definitions/:name`)                                                                                          |
| Q-I5 | §5.1 Cluster Deployment List           | Deferred to a later iteration                                                                                                                    |
| Q-I6 | §5.1 Jump-off from PluginPreset/Plugin | Clickable link on the PluginDefinition name in PluginPreset and Plugin views                                                                     |
| Q-I7 | §4 Non-Goals                           | No write ops; no Catalog management; no cluster deployment view in v1                                                                            |
| Q-I8 | §6 Release Scope                       | v1: list (Name, Version, filter/search) + detail page (Name, Version, Description, DocsURL, YAML tab) + clickable links from PluginPreset/Plugin |
| Q-I9 | §7 API – QA Availability               | Available in any running Greenhouse instance; local KinD via `make setup`                                                                        |

### 💡 Nice-to-have — resolved

| ID   | Section              | Resolution                                                  |
| ---- | -------------------- | ----------------------------------------------------------- |
| Q-N1 | §7 API Rate Limits   | Standard k8s limits; informer/watch pattern — no polling    |
| Q-N2 | §7 API Error Shape   | Standard k8s `Status` error body                            |
| Q-N3 | §8 Dependencies      | No blocking dependencies; no cross-team approvals required  |
| Q-N4 | §9 Rollout & Support | All-at-once release; no feature flag                        |
| Q-N5 | Doc Control          | UI Team / Greenhouse Team; no target release quarter stated |

---

## What is already solid

The issue provides a clear, specific **user story** ("As an Operator I want to understand what PluginDefinitions are available…") and a concrete **list of UI fields** for both the list view and the detail view. The intent is unambiguous. The `DocsURL` field reference links directly to the API types file, which is a useful starting point. The priority (Medium) and the deferral of filters to a later iteration are also explicitly stated, which is good scope discipline.
