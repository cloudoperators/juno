/*
 * SPDX-FileCopyrightText: 2025 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { Breadcrumb as BreadcrumbContainer, BreadcrumbItem } from "@cloudoperators/juno-ui-components"
import { isMatch, useMatches, useNavigate } from "@tanstack/react-router"
import { locationMemory } from "../../../lib/locationMemory"

export const Breadcrumb = () => {
  const navigate = useNavigate()
  const matches = useMatches()
  const matchesWithCrumbs = matches.filter((match) => isMatch(match, "loaderData.crumb"))

  return (
    <BreadcrumbContainer className="mb-6">
      {matchesWithCrumbs.map((match, i) => {
        const { pathname, loaderData } = match

        // crumb information needs to be there
        if (!loaderData?.crumb) return null

        const { crumb } = loaderData

        return (
          <BreadcrumbItem
            key={i}
            label={crumb?.label}
            icon={"icon" in crumb ? (crumb.icon as any) : undefined}
            onClick={(e) => {
              e.preventDefault()
              // Restore the target page's own last-known state (filters, search term)
              // from location memory, so a crumb returns you to how you left that page
              // without dragging another section's filters along.
              const remembered = locationMemory.getLocation(pathname)
              navigate({
                to: pathname,
                search: remembered?.search ?? {},
              })
            }}
          />
        )
      })}
    </BreadcrumbContainer>
  )
}
