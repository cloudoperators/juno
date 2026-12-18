/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { PluginPresetSearchParams } from "../../routes/admin/plugin-presets"
import { AppProps, AuthFilterSource } from "../../Shell"
import { FilterSettings } from "./common/types"
import { SELECTED_FILTER_PREFIX } from "./constants"
import { Cluster, PluginPreset } from "./types/k8sTypes"
import { User } from "../../routes/__root"

const AUTH_FIELD_RESOLVERS: Record<AuthFilterSource, (user: User) => string[]> = {
  supportGroups: (user) => user.supportGroups,
}

/**
 * Builds default filter entries from AppProps.
 * - initialFilters: static values provided at configuration time
 * - authFilters: values resolved from the auth context at runtime
 *
 * No filter key is hardcoded here; the mapping is fully driven by AppProps.
 */
export const getDefaultFiltersFromAppProps = (
  appProps: AppProps,
  user: User
): Array<{ id: string; value: string }> => {
  const filters: Array<{ id: string; value: string }> = []

  for (const [id, values] of Object.entries(appProps.initialFilters ?? {})) {
    for (const value of values) {
      filters.push({ id, value })
    }
  }

  for (const [id, authField] of Object.entries(appProps.authFilters ?? {})) {
    const resolve = AUTH_FIELD_RESOLVERS[authField]
    if (resolve) {
      for (const value of resolve(user)) {
        filters.push({ id, value })
      }
    }
  }

  return filters
}

// Get the "Ready" condition from a PluginPreset
export const getReadyCondition = (preset: PluginPreset | Cluster) => {
  return preset.status?.statusConditions?.conditions?.find((condition) => condition.type === "Ready")
}

// Check if a PluginPreset is ready
export const isReady = (preset: PluginPreset | Cluster) => {
  const readyCondition = getReadyCondition(preset)
  return readyCondition?.type === "Ready" && readyCondition?.status === "True"
}

/**
 * Creates an abbreviation from a string by extracting all capital letters.
 * If there's only one capital letter (single word), returns the whole word.
 * @param text - The text to abbreviate
 * @returns The abbreviation composed of capital letters, or the original text if single word
 * @example
 * createAbbreviation("AllPluginsReady") // returns "APR"
 * @example
 * createAbbreviation("Ready") // returns "Ready"
 */
export const createConditionAbbreviation = (text: string) => {
  const capitals = text.match(/[A-Z]/g)
  if (!capitals || capitals.length <= 1) {
    return text
  }
  return capitals.join("")
}

// Replace _.isEmpty()
export const isEmpty = (value: any): boolean => {
  if (value == null) return true
  if (typeof value === "string" || Array.isArray(value)) return value.length === 0
  if (typeof value === "object") return Object.keys(value).length === 0
  return false
}

// Extract filters from the search parameters, looking for keys that start with SELECTED_FILTER_PREFIX
export const extractFilterSettingsFromSearchParams = (searchParams: PluginPresetSearchParams): FilterSettings => ({
  searchTerm: searchParams.searchTerm,
  selectedFilters: Object.entries(searchParams)
    .filter(([key]) => key.startsWith(SELECTED_FILTER_PREFIX))
    .flatMap(([key, value]) => {
      const id = key.slice(SELECTED_FILTER_PREFIX.length)
      if (Array.isArray(value)) {
        return value.map((v) => ({ id, value: v }))
      }
      return [{ id, value: value as string }]
    }),
})

/**
 * This function converts the selected filters from the FilterSettings into a format that is accepted by the url-state-provider/v2/encode
 * Examples:
 * Input:
 *   filterSettings = {
 *     selectedFilters: [
 *       { name: "region", value: "eu", inactive: false },
 *       { name: "region", value: "us", inactive: false },
 *       { name: "owner", value: "alice", inactive: false }
 *     ]
 *   }
 * Output:
 *   {
 *     "selected_region": ["eu", "us"],
 *     "selected_owner": "alice"
 *   }
 */
export const getFiltersForUrl = (filterSettings: FilterSettings) => {
  const result: Record<string, string | string[] | undefined> = {
    searchTerm: filterSettings.searchTerm || undefined,
  }

  if (filterSettings?.selectedFilters && filterSettings.selectedFilters.length > 0) {
    filterSettings.selectedFilters.forEach((filter) => {
      const key = `${SELECTED_FILTER_PREFIX}${filter.id}`
      if (result[key]) {
        result[key] = Array.isArray(result[key]) ? [...result[key], filter.value] : [result[key], filter.value]
      } else {
        result[key] = filter.value
      }
    })
  }

  return result
}

export const formatAge = (jsDateAllowedInput: string | number | Date): string => {
  const now = new Date()
  const inputDate = new Date(jsDateAllowedInput)

  const diffMs = Math.abs(now.getTime() - inputDate.getTime())

  const seconds = Math.floor(diffMs / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  const parts: string[] = []

  if (days > 0) parts.push(`${days} ${days === 1 ? "day" : "days"}`)
  if (hours % 24 > 0) parts.push(`${hours % 24} ${hours % 24 === 1 ? "hour" : "hours"}`)
  if (minutes % 60 > 0) parts.push(`${minutes % 60} ${minutes % 60 === 1 ? "minute" : "minutes"}`)

  return parts.length > 0 ? parts.join(", ") : "0 minutes"
}

// Check if a URL is safe
export const getSafeExternalUrl = (url: string) => {
  try {
    const parsedUrl = new URL(url)
    if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
      return parsedUrl.toString()
    }
  } catch {
    return null
  }
  return null
}
