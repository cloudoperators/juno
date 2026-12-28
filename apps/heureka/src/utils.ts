/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, Dispatch, SetStateAction } from "react"
import { KnownIcons } from "@cloudoperators/juno-ui-components"
import { z } from "zod"

/** Zod schema for optional URL search params that may be parsed as numbers by TanStack Router. */
export const optionalStringSchema = z.preprocess((val) => {
  if (val === undefined || val === null) return undefined
  if (typeof val === "string") return val
  if (typeof val === "number" || typeof val === "boolean") return String(val)
  return undefined
}, z.string().optional())

export const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export const getSeverityColor = (severity: string): string => {
  switch (severity.toLowerCase()) {
    case "critical":
      return "text-theme-severity-critical"
    case "high":
      return "text-theme-severity-high"
    case "medium":
      return "text-theme-severity-medium"
    case "low":
      return "text-theme-severity-low"
    case "none":
      return "text-theme-severity-unknown"
    default:
      return "text-theme-default"
  }
}

export const iconMap: Record<string, KnownIcons> = {
  critical: "severityCritical",
  high: "severityHigh",
  medium: "severityMedium",
  low: "severityLow",
  none: "severityUnknown",
}

/**
 * Hook to detect if text content overflows its container
 * @param text - The text content to check
 * @returns Object containing needsExpansion boolean and textRef for the element
 */
export const useTextOverflow = (text: string | null) => {
  const [needsExpansion, setNeedsExpansion] = useState(false)
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!text || !textRef.current) {
      setNeedsExpansion(false)
      return
    }

    const element = textRef.current
    // Check if text overflows by comparing scroll width/height with client width/height
    const isOverflowing = element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth

    setNeedsExpansion(isOverflowing)
  }, [text])

  return { needsExpansion, textRef }
}

/**
 * Utility functions to replace lodash dependencies
 */

// Replace _.isEmpty()
export const isEmpty = (value: unknown): boolean => {
  if (value == null) return true
  if (typeof value === "string" || Array.isArray(value)) return value.length === 0
  if (typeof value === "object") return Object.keys(value).length === 0
  return false
}

// Replace _.isNil()
export const isNil = (value: unknown): value is null | undefined => {
  return value == null
}

// Replace _.omit()
export const omit = <T extends Record<string, unknown>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
  const result = { ...obj }
  keys.forEach((key) => {
    delete result[key]
  })
  return result
}

// Replace _.map() for objects - transforms object values
export const mapObject = <T, U>(obj: Record<string, T>, iteratee: (value: T, key: string) => U): Record<string, U> => {
  const result: Record<string, U> = {}
  Object.entries(obj).forEach(([key, value]) => {
    result[key] = iteratee(value, key)
  })
  return result
}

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
 * Like useState, but automatically clears the value to null after `duration` ms.
 * An optional `shouldExpire` predicate controls which values auto-clear (defaults to all non-null values).
 */
export function useTimedState<T>(
  duration: number,
  shouldExpire?: (value: T) => boolean
): [T | null, Dispatch<SetStateAction<T | null>>] {
  const [value, setValue] = useState<T | null>(null)
  const shouldExpireRef = useRef<typeof shouldExpire>(undefined)

  // Keep the ref updated with the latest predicate without tying the timer effect
  // to the predicate's identity (which may change across renders).
  useEffect(() => {
    shouldExpireRef.current = shouldExpire
  }, [shouldExpire])

  useEffect(() => {
    if (value === null) return
    const predicate = shouldExpireRef.current
    if (predicate && !predicate(value)) return
    const timer = setTimeout(() => setValue(null), duration)
    return () => clearTimeout(timer)
  }, [value, duration])

  return [value, setValue]
}

/**
 * Extracts the first 7 characters after "sha256:" from a version string.
 * If the version doesn't match the pattern, returns the original version.
 * @param version - The version string (e.g., "sha256:abc123def456...")
 * @returns The first 7 characters after "sha256:" or the original version
 */
export const getShortSha256 = (version: string): string => {
  if (!version) return version

  // Check if it starts with "sha256:"
  const sha256Match = version.match(/^sha256:(.{7})/)
  if (sha256Match) {
    return sha256Match[1] // Return the first 7 characters after "sha256:"
  }

  // If it doesn't match the pattern, return as is
  return version
}
