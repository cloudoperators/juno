---
"@cloudoperators/juno-app-greenhouse": patch
---

Admin Area status column redesign: merged the separate status-icon and "Ready/Not Ready" text columns into a single Status column across all list views (Clusters, PluginPresets, ClusterDetail plugin instances, PluginPresetDetail plugin instances). Column headers now show "Status" text instead of the monitorHeart icon. The Cluster Detail node count no longer shows zero-value counts (e.g. "8 nodes (8 ready)" instead of "8 nodes (8 ready, 0 not ready)").
