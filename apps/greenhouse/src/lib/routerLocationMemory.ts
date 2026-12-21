/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnyRouter, AnySchema } from "@tanstack/react-router"

/**
 * Generic, app-agnostic "remember where I was" utility for TanStack Router.
 *
 * Recording is router-level and fully automatic: `install(router)` subscribes to the router's
 * resolved-navigation events and records the location (pathname + search) of every page the user
 * visits. Nothing has to be statically enumerated, so file-based routes added later are covered
 * without any change here.
 *
 * Restoring is left to the caller, which knows its own intent:
 * - `getLocation(pathname)` returns a specific page's last search (per-page state).
 * - `getLastLocationUnder(prefix)` returns the most recent page visited under a path prefix,
 *   which is how a section entry point (e.g. a nav tab) can jump back to the deepest/last page
 *   the user was on within that section.
 *
 * This module has no dependency on any specific app, so it can be copied verbatim into another
 * TanStack Router app. Create one instance, install it on the router, and query it where needed.
 */
export type StoredLocation = { pathname: string; search: AnySchema }

export type RouterLocationMemoryOptions = {
  /** When false, recording is a no-op and lookups return undefined (feature disabled). Default true. */
  enabled?: boolean
  /** Maximum number of distinct pathnames to retain (oldest evicted first). Default 50. */
  maxEntries?: number
}

export type RouterLocationMemory = {
  /** Low-level primitive: remember the search for a pathname (most-recently recorded wins). */
  record: (pathname: string, search: AnySchema) => void
  /** Subscribe to a router so every resolved navigation is recorded. Returns an unsubscribe fn. */
  install: (router: AnyRouter) => () => void
  /** The last search recorded for an exact pathname, if any. */
  getLocation: (pathname: string) => StoredLocation | undefined
  /** The most recently visited location whose pathname is the prefix itself or nested under it. */
  getLastLocationUnder: (prefix: string) => StoredLocation | undefined
  /** Clears all remembered locations (for tests, or on user/session change). */
  reset: () => void
}

export const createRouterLocationMemory = ({
  enabled = true,
  maxEntries = 50,
}: RouterLocationMemoryOptions = {}): RouterLocationMemory => {
  // Insertion order doubles as recency: a re-recorded pathname is moved to the end.
  const memory = new Map<string, StoredLocation>()

  const record = (pathname: string, search: AnySchema) => {
    if (!enabled) return
    memory.delete(pathname)
    memory.set(pathname, { pathname, search })
    // Bound the store: drop the least-recently recorded entries past the cap.
    while (memory.size > maxEntries) {
      const oldest = memory.keys().next().value
      if (oldest === undefined) break
      memory.delete(oldest)
    }
  }

  const install = (router: AnyRouter) =>
    router.subscribe("onResolved", ({ toLocation }) => record(toLocation.pathname, toLocation.search as AnySchema))

  const getLocation = (pathname: string): StoredLocation | undefined => (enabled ? memory.get(pathname) : undefined)

  const isUnder = (pathname: string, prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`)

  const getLastLocationUnder = (prefix: string): StoredLocation | undefined => {
    if (!enabled) return undefined
    let last: StoredLocation | undefined
    for (const loc of memory.values()) {
      if (isUnder(loc.pathname, prefix)) last = loc
    }
    return last
  }

  const reset = () => memory.clear()

  return { record, install, getLocation, getLastLocationUnder, reset }
}
