/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import type { IdTokenData, ParsedTokenData } from "./types"
import { decodeBase64Json } from "./utils"

/**
 * Extract auth data from id_token
 * @param idToken - JWT token string
 * @returns Decoded token data
 */
export function decodeIDToken(idToken: string): IdTokenData {
  const [_head, tokenData, _signature] = idToken.split(".")
  const decoded = decodeBase64Json(tokenData)

  // Validate decoded payload is an object before returning
  if (!decoded || typeof decoded !== "object") {
    throw new Error("bad format of id_token")
  }

  return decoded as IdTokenData
}

const capitalize = (str: string): string => {
  if (!str || str.length === 0) return ""

  let result = str.charAt(0).toUpperCase()
  if (str.length > 1) result += str.slice(1)
  return result
}

interface EmailName {
  firstName: string
  lastName: string
}

const extractNameFromEmail = (email: string): EmailName | null | undefined => {
  if (!email) return null
  try {
    const match = email.match(/^([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    if (!match) return null
    const emailName = match[1]
    const index = emailName.indexOf(".")
    let firstName = emailName.slice(0, index)
    let lastName = emailName.substring(index + 1)
    firstName = firstName
      .split("-")
      .map((t: string) => capitalize(t))
      .join("-")
    lastName = lastName
      .split(".")
      .map((t: string) => capitalize(t))
      .join(" ")
    return { firstName, lastName }
  } catch (_) {
    console.info("(OAUTH) could not determine first and last names")
  }
}

/**
 * Parse and process ID token data into user information
 * @param tokenData - Raw ID token payload
 * @returns Parsed token data with user information
 */
export function parseIdTokenData(tokenData: IdTokenData, avatarBaseUrl?: string): ParsedTokenData {
  const email = tokenData.mail || tokenData.email || ""
  const loginName = tokenData.login_name || tokenData.name || tokenData.subject || tokenData.sub || ""
  let firstName = tokenData.first_name
  let lastName = tokenData.last_name
  if (!firstName && !lastName) {
    const userName = extractNameFromEmail(email)
    firstName = firstName || userName?.firstName
    lastName = lastName || userName?.lastName
  }
  const regex = new RegExp("^[cdispCDISP][0-9]+$")
  // Use the name claim for userId (SAP employee ID like D123456)
  // The sub claim is an opaque identifier per OIDC spec, not a user ID
  const userId = tokenData?.name?.match?.(regex) ? tokenData.name : null
  // strip trailing slash to avoid double slashes in constructed URLs
  const baseUrl = avatarBaseUrl?.replace(/\/$/, "")

  const parsedData: ParsedTokenData = {
    loginName,
    email,
    firstName: firstName || "",
    lastName: lastName || "",
    fullName: `${firstName} ${lastName}`,
    expiresAt: (tokenData.exp || 0) * 1000,
    expiresAtDate: new Date((tokenData.exp || 0) * 1000),
    groups: tokenData.groups,
    userId: userId,
    avatarUrl: {
      small: baseUrl && (userId || loginName) ? `${baseUrl}/${encodeURIComponent(userId || loginName)}?size=24` : "",
      large: baseUrl && (userId || loginName) ? `${baseUrl}/${encodeURIComponent(userId || loginName)}?size=256` : "",
      default: baseUrl && (userId || loginName) ? `${baseUrl}/${encodeURIComponent(userId || loginName)}` : "",
    },
  }

  if (Array.isArray(tokenData.groups)) {
    tokenData.groups.forEach((item: string) => {
      if (item.startsWith("organization:")) {
        parsedData.organizations = parsedData.organizations || []
        parsedData.organizations.push(item.substring("organization:".length))
      }
      if (item.startsWith("team:")) {
        parsedData.teams = parsedData.teams || []
        parsedData.teams.push(item.substring("team:".length))
      }
      if (item.startsWith("role:")) {
        parsedData.roles = parsedData.roles || []
        parsedData.roles.push(item.substring("role:".length))
      }
      if (item.startsWith("support-group:")) {
        parsedData.supportGroups = parsedData.supportGroups || []
        parsedData.supportGroups.push(item.substring("support-group:".length))
      }
    })
  }

  return parsedData
}
