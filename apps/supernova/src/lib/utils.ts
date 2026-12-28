/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { z } from "zod"

/** Zod schema for optional URL search params that may be parsed as numbers by TanStack Router. */
export const optionalStringSchema = z.preprocess((val) => {
  if (val === undefined || val === null) return undefined
  if (typeof val === "string") return val
  if (typeof val === "number" || typeof val === "boolean") return String(val)
  return undefined
}, z.string().optional())

import { AlertItem, SeverityCounts } from "./createAlertsSlice"

export const severityToSemanticName = (severity: any) => {
  switch (severity) {
    case "critical":
      return "danger"
    case "warning":
      return "warning"
    case "info":
      return "info"
    default:
      return severity
  }
}

export const descriptionParsed = (text: any) => {
  if (!text) return ""
  // urls in descriptions follow the schema: <URL|URL-NAME>
  // Parse description and replace urls with a-tags
  const regexUrl = /<(http[^>|]+)\|([^>]+)>/g
  const urlParsed = text.replace(regexUrl, `<a href="$1" target="_blank" style="text-decoration: underline;">$2</a>`)

  // replace text wrapped in *..* by strong tags
  const regexBold = /\*(.*)\*/g
  const boldParsed = urlParsed.replace(regexBold, `<strong>$1</strong>`)

  const regexCode = /`(.*)`/g
  return boldParsed.replace(regexCode, `<code class="inline-code">$1</code>`)
}

// Capitalize first char, underscores to spaces, camel case to spaces, all words except the first to lower case
export const humanizeString = (value: any) => {
  if (!value) {
    return value
  }

  const camelCaseMatch = /([A-Z])/g
  const underscoreMatch = /_/g

  const camelCaseToSpaces = value.replace(camelCaseMatch, " $1")
  const underscoresToSpaces = camelCaseToSpaces.replace(underscoreMatch, " ")

  // all together now (also capitalize first word and lowercase all other words)
  const humanized = underscoresToSpaces.charAt(0).toUpperCase() + underscoresToSpaces.slice(1).toLowerCase()

  return humanized
}

// count alerts and create a map
// {
//   global: { total: number, critical: number, ...},
//   regions: {
//     "eu-de-1": { total: number, critical: {total: number, suppressed: number}, warning: {...}, ...}
//   }, ...
// }
export const countAlerts = (alerts: AlertItem[]) => {
  const counts: {
    global: {
      total: number
      critical: number
      warning?: number
      info?: number
      [key: string]: number | undefined
    }

    regions: Record<string, SeverityCounts>
  } = { global: { total: 0, critical: 0 }, regions: {} }

  if (!alerts || alerts.length === 0) return counts

  // run through each alert once and adjust different types of counts as necessary
  alerts.forEach((alert: any) => {
    // total number of alerts
    counts.global.total += 1

    const region = alert.labels?.region
    const severity = alert.labels?.severity
    const state = alert.status?.state

    // global count per severity
    counts.global[severity] = (counts.global[severity] ?? 0) + 1

    // count per region and severity
    counts.regions[region] = counts.regions[region] || {} // init
    counts.regions[region].total = counts.regions[region].total || 0 // init
    counts.regions[region].total += 1

    // total count per region and severity
    counts.regions[region][severity] = counts.regions[region][severity] || {} // init
    counts.regions[region][severity]["total"] = counts.regions[region][severity]?.total || 0 // init
    counts.regions[region][severity]["total"] += 1
    // suppressed per region and severity
    if (state === "suppressed") {
      counts.regions[region][severity].suppressed = counts.regions[region][severity]?.suppressed || 0 // init
      counts.regions[region][severity].suppressed += 1
    }
  })

  return counts
}

/**
 * This method sorts the alerts first by severity (critical -> warning -> others), then by status, then by startsAt timestamp and finally by region
 * @param {array} items, a list of alerts
 * @returns {array} sorted alerts
 */
export const sortAlerts = (items: any) => {
  const importantSeverities = ["critical", "warning"]

  return items.sort((a: any, b: any) => {
    if (
      (a.labels?.severity === "critical" && b.labels?.severity !== "critical") ||
      (a.labels?.severity === "warning" && importantSeverities.indexOf(b.labels?.severity) < 0)
    )
      return -1
    else if (a.labels?.severity === b.labels?.severity && a.status?.state !== b.status?.state && a.status?.state)
      return a.status?.state.localeCompare(b.status?.state)
    else if (
      a.labels?.severity === b.labels?.severity &&
      a.status?.state === b.status?.state &&
      a.startsAt !== b.startsAt &&
      b.startsAt
    )
      return b.startsAt?.localeCompare(a.startsAt)
    else if (
      a.labels?.severity === b.labels?.severity &&
      a.status?.state === b.status?.state &&
      a.startsAt === b.startsAt &&
      a.labels?.region
    )
      return a.labels?.region?.localeCompare(b.labels?.region)
    else return 1
  })
}

export const isObjectWithKeys = (value: any) =>
  value !== null && typeof value === "object" && Object.keys(value).length > 0

/**
 * Filters raw URL search params to only known keys and keys that start with any allowed prefix.
 * Use this before Zod parsing when you need prefix-based catchall validation
 * (Zod v4 no longer provides ctx.path in preprocess).
 *
 * Reusable pattern for route validateSearch: filter first, then parse with a schema that has
 * .catchall(z.union([z.string(), z.array(z.string()), z.undefined()])).
 */
export function filterSearchParamsByPrefix(
  raw: Record<string, unknown>,
  knownKeys: string[],
  allowedPrefixes: string[]
): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  for (const key of knownKeys) {
    if (Object.prototype.hasOwnProperty.call(raw, key)) {
      result[key] = raw[key]
    }
  }
  for (const key of Object.keys(raw)) {
    if (allowedPrefixes.some((p) => key.startsWith(p))) {
      result[key] = raw[key]
    }
  }
  return result
}

/**
 * Resolves a URL template string by replacing placeholders with values from the alert object.
 *
 * Supported placeholders:
 *   {labels.xxx}        — alert.labels.xxx, percent-encoded
 *   {annotations.xxx}   — alert.annotations.xxx, percent-encoded
 *   {alert.xxx}         — alert.xxx (root-level field), percent-encoded
 *   {labels.xxx!}       — alert.labels.xxx, raw (no encoding) — use when the value is already URL-safe
 *   {annotations.xxx!}  — alert.annotations.xxx, raw (no encoding)
 *   {alert.xxx!}        — alert.xxx, raw (no encoding) — use for fields like generatorURL that contain path+query
 *
 * Returns null if any placeholder has no corresponding value in the alert, or if
 * the resolved URL does not use the http(s) or mailto: scheme, so callers can skip rendering the link.
 */
export const resolveJumpOffLinkUrl = (urlTemplate: string, alert: Record<string, any>): string | null => {
  const placeholderPattern = /\{(labels|annotations|alert)\.([^}!]+)(!?)\}/g
  let hasUnresolved = false

  // The replacer-function form is used (not a string replacement) so that `$`-sequences in
  // the substituted value are not interpreted as special replacement patterns. The returned
  // value is encoded so spaces, `&`, `=`, `#`, etc. cannot break or inject into the URL.
  // The trailing `!` modifier opts out of encoding — use only for values that are already
  // URL-safe (e.g. generatorURL, which contains a path and query string).
  const resolved = urlTemplate.replace(placeholderPattern, (_match, source, key, raw) => {
    const value = source === "alert" ? alert?.[key] : alert?.[source]?.[key]
    // Only null/undefined counts as missing; falsy-but-present values like 0 or "" are kept.
    if (value == null) {
      hasUnresolved = true
      return ""
    }
    // Root-level alert fields (source === "alert") must be strings — objects/arrays cannot be encoded into a URL.
    if (source === "alert" && typeof value !== "string") {
      hasUnresolved = true
      return ""
    }
    return raw === "!" ? String(value) : encodeURIComponent(value)
  })

  if (hasUnresolved) return null

  // Only http(s) and mailto: links are allowed, so a configured `javascript:` or `data:` URL
  // cannot be set as an href and executed on click (XSS).
  try {
    const { protocol } = new URL(resolved)
    if (protocol !== "https:" && protocol !== "http:" && protocol !== "mailto:") return null
  } catch {
    return null
  }

  return resolved
}
