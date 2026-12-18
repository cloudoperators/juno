/*
 * SPDX-FileCopyrightText: 2025 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { useNavigate, useMatches } from "@tanstack/react-router"
import { TopNavigation, TopNavigationItem } from "@cloudoperators/juno-ui-components"
import { markAdminTabVisited } from "../adminTabState"
import { locationMemory } from "../../../lib/locationMemory"
import { ADMIN_ROUTES, AdminRoute } from "../adminRoutes"

export const navigationItems = [
  { label: "PluginPresets", value: ADMIN_ROUTES.PLUGIN_PRESETS },
  { label: "Clusters", value: ADMIN_ROUTES.CLUSTERS },
  { label: "Exposed Services", value: ADMIN_ROUTES.EXPOSED_SERVICES },
] as const
export type { AdminRoute }

const isValidNavigationValue = (value: unknown): value is AdminRoute => {
  return typeof value === "string" && navigationItems.some((item) => item.value === value)
}

const getNavigationValueFromPath = (path: string): AdminRoute | undefined => {
  return navigationItems.find((item) => path.includes(item.value))?.value
}

export const Navigation = () => {
  const navigate = useNavigate()
  const matches = useMatches()

  const handleTabSelect = (link: React.ReactNode) => {
    // Type guard to ensure link is a valid NavigationItem value
    if (isValidNavigationValue(link)) {
      const currentMatch = matches[matches.length - 1]
      const currentNavValue = getNavigationValueFromPath(currentMatch.id)
      if (currentNavValue) {
        // Only mark the tab as visited when on the list route itself, not a child detail route.
        // e.g. opening /admin/clusters/$name directly and switching tabs must not prevent
        // beforeLoad from applying default filters when the list is visited for the first time.
        const currentRouteId = currentMatch.routeId
        if (currentRouteId === currentNavValue || currentRouteId === `${currentNavValue}/`) {
          markAdminTabVisited(currentNavValue)
        }
      }
      // Restore the last page the user was on within the target section. State is recorded
      // app-wide by locationMemory (installed on the router in Shell), so this covers every way
      // the user may have left the section: tab switch, breadcrumb, or a cross-section link.
      const target = locationMemory.getLastLocationUnder(link)
      if (target) {
        navigate({ to: target.pathname, search: target.search })
      } else {
        navigate({ to: link })
      }
    }
  }

  const getActiveItem = () => {
    const currentPath = matches[matches.length - 1].id
    const activeItem = navigationItems.find((item) => currentPath.includes(item.value))
    return activeItem ? activeItem.value : ""
  }

  return (
    <TopNavigation activeItem={getActiveItem()} onActiveItemChange={handleTabSelect}>
      {navigationItems.map((item) => (
        <TopNavigationItem key={item.value} value={item.value} label={item.label} />
      ))}
    </TopNavigation>
  )
}
