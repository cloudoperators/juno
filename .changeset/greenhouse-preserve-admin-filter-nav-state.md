---
"@cloudoperators/juno-app-greenhouse": patch
---

Admin Area now preserves filter and navigation state. Selected filters and search terms are remembered per page, so navigating back via breadcrumbs or switching between the PluginPresets, Clusters, and Exposed Services tabs returns you to the deepest detail page you were viewing with its filters intact. The last visited page for each section is captured passively on every navigation, so state is preserved no matter how you leave a section (tab switch, breadcrumb, or a cross-section link), and a filter from one section no longer leaks into another when you follow a cross-section link.
