/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect, vi } from "vitest"
import { createRouterLocationMemory } from "./routerLocationMemory"
import type { AnyRouter } from "@tanstack/react-router"

describe("createRouterLocationMemory", () => {
  it("records a page's search and returns it by exact pathname", () => {
    const mem = createRouterLocationMemory()
    mem.record("/admin/clusters/my-cluster", { selectedFilter_support_group: "sci-admin" })
    expect(mem.getLocation("/admin/clusters/my-cluster")).toEqual({
      pathname: "/admin/clusters/my-cluster",
      search: { selectedFilter_support_group: "sci-admin" },
    })
    expect(mem.getLocation("/admin/clusters")).toBeUndefined()
  })

  it("getLastLocationUnder returns the most recent page under a prefix (including the prefix itself)", () => {
    const mem = createRouterLocationMemory()
    mem.record("/admin/clusters", {})
    mem.record("/admin/clusters/c1", {})
    mem.record("/admin/plugin-presets/p1", {})
    // most recent under /admin/clusters is c1
    expect(mem.getLastLocationUnder("/admin/clusters")?.pathname).toBe("/admin/clusters/c1")
    // navigating back to the list makes the list the most recent
    mem.record("/admin/clusters", {})
    expect(mem.getLastLocationUnder("/admin/clusters")?.pathname).toBe("/admin/clusters")
  })

  it("does not treat a sibling prefix as nested (no false positive)", () => {
    const mem = createRouterLocationMemory()
    mem.record("/admin/clusters-archive/x", {})
    expect(mem.getLastLocationUnder("/admin/clusters")).toBeUndefined()
  })

  it("is a no-op when disabled", () => {
    const mem = createRouterLocationMemory({ enabled: false })
    mem.record("/admin/clusters/my-cluster", {})
    expect(mem.getLocation("/admin/clusters/my-cluster")).toBeUndefined()
    expect(mem.getLastLocationUnder("/admin/clusters")).toBeUndefined()
  })

  it("reset clears everything", () => {
    const mem = createRouterLocationMemory()
    mem.record("/admin/clusters/c1", {})
    mem.reset()
    expect(mem.getLastLocationUnder("/admin/clusters")).toBeUndefined()
  })

  it("evicts the oldest entries past maxEntries", () => {
    const mem = createRouterLocationMemory({ maxEntries: 2 })
    mem.record("/admin/clusters/c1", {})
    mem.record("/admin/clusters/c2", {})
    mem.record("/admin/clusters/c3", {})
    // c1 was the oldest and should have been evicted
    expect(mem.getLocation("/admin/clusters/c1")).toBeUndefined()
    expect(mem.getLocation("/admin/clusters/c2")).toBeDefined()
    expect(mem.getLocation("/admin/clusters/c3")).toBeDefined()
  })

  it("re-recording a pathname refreshes its recency without growing the store", () => {
    const mem = createRouterLocationMemory({ maxEntries: 2 })
    mem.record("/admin/clusters/c1", {})
    mem.record("/admin/clusters/c2", {})
    mem.record("/admin/clusters/c1", { searchTerm: "x" }) // refresh c1 -> c2 is now oldest
    mem.record("/admin/clusters/c3", {})
    expect(mem.getLocation("/admin/clusters/c2")).toBeUndefined()
    expect(mem.getLocation("/admin/clusters/c1")?.search).toEqual({ searchTerm: "x" })
    expect(mem.getLocation("/admin/clusters/c3")).toBeDefined()
  })

  it("install subscribes to the router's onResolved event and records toLocation", () => {
    const mem = createRouterLocationMemory()
    let handler: ((event: { toLocation: { pathname: string; search: unknown } }) => void) | undefined
    const unsubscribe = vi.fn()
    const fakeRouter = {
      subscribe: vi.fn((eventType: string, fn: typeof handler) => {
        expect(eventType).toBe("onResolved")
        handler = fn
        return unsubscribe
      }),
    } as unknown as AnyRouter

    const returned = mem.install(fakeRouter)
    handler?.({ toLocation: { pathname: "/admin/clusters/c9", search: { searchTerm: "db" } } })

    expect(mem.getLocation("/admin/clusters/c9")?.search).toEqual({ searchTerm: "db" })
    expect(returned).toBe(unsubscribe)
  })
})
