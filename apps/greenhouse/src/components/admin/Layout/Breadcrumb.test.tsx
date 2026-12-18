/*
 * SPDX-FileCopyrightText: 2025 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router"
import { Breadcrumb } from "./Breadcrumb"
import { locationMemory } from "../../../lib/locationMemory"

describe("Breadcrumb", () => {
  it("renders breadcrumb items from route loader data", async () => {
    const rootRoute = createRootRoute({
      component: () => <Outlet />,
    })

    const adminRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/admin",
      component: () => (
        <div>
          <Breadcrumb />
        </div>
      ),
      loader: () => ({
        crumb: { label: "Admin" },
      }),
    })

    const routeTree = rootRoute.addChildren([adminRoute])
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({
        initialEntries: ["/admin"],
      }),
    })

    render(<RouterProvider router={router} />)

    expect(await screen.findByText("Admin")).toBeInTheDocument()
  })

  it("renders multiple breadcrumb items for nested routes", async () => {
    const rootRoute = createRootRoute({
      component: () => <Outlet />,
    })

    const adminRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/admin",
      component: () => <Outlet />,
      loader: () => ({
        crumb: { label: "Admin" },
      }),
    })

    const clustersRoute = createRoute({
      getParentRoute: () => adminRoute,
      path: "/clusters",
      component: () => (
        <div>
          <Breadcrumb />
        </div>
      ),
      loader: () => ({
        crumb: { label: "Clusters" },
      }),
    })

    const routeTree = rootRoute.addChildren([adminRoute.addChildren([clustersRoute])])
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({
        initialEntries: ["/admin/clusters"],
      }),
    })

    render(<RouterProvider router={router} />)
    expect(await screen.findByText("Admin")).toBeInTheDocument()
    expect(await screen.findByText("Clusters")).toBeInTheDocument()
  })

  it("restores a list page's remembered filters when navigating back via a breadcrumb", async () => {
    const user = userEvent.setup()

    // The user had a filter applied on the list before drilling into the detail.
    // Location memory holds that state; the detail URL itself carries no filters.
    locationMemory.reset()
    locationMemory.record("/admin/plugin-presets", { selectedFilter_support_group: "sci-admin" })

    const rootRoute = createRootRoute({ component: () => <Outlet /> })

    const listRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/admin/plugin-presets",
      // mirrors the real list route accepting filter params
      validateSearch: (search: Record<string, unknown>): { selectedFilter_support_group?: string } => ({
        selectedFilter_support_group: search.selectedFilter_support_group as string | undefined,
      }),
      component: () => <Outlet />,
      loader: () => ({ crumb: { label: "PluginPresets", icon: "home" } }),
    })

    const detailRoute = createRoute({
      getParentRoute: () => listRoute,
      path: "/$pluginPresetName",
      component: () => (
        <div>
          <Breadcrumb />
        </div>
      ),
      loader: ({ params }) => ({ crumb: { label: params.pluginPresetName } }),
    })

    const routeTree = rootRoute.addChildren([listRoute.addChildren([detailRoute])])
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({
        initialEntries: ["/admin/plugin-presets/my-preset"],
      }),
    })

    render(<RouterProvider router={router} />)

    const homeCrumb = await screen.findByText("PluginPresets")
    await user.click(homeCrumb)

    expect(router.state.location.pathname).toBe("/admin/plugin-presets")
    expect(router.state.location.search).toEqual({ selectedFilter_support_group: "sci-admin" })
  })
})
