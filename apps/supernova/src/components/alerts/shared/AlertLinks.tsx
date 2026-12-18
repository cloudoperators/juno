/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react"

import { Stack } from "@cloudoperators/juno-ui-components"
import { useGlobalsAlertJumpOffLinks } from "../../StoreProvider"
import { resolveJumpOffLinkUrl } from "../../../lib/utils"
import type { JumpOffLink } from "../../../App"

const isValidHttpUrl = (url: string): boolean => {
  try {
    const { protocol } = new URL(url)
    return protocol === "https:" || protocol === "http:"
  } catch {
    return false
  }
}

// Resolves a single {labels.xxx}, {annotations.xxx}, or {alert.xxx} placeholder to its string value.
// Returns null if the template is not exactly one placeholder, the value is missing, or (when
// rejectRawModifier is true) the placeholder uses the ! modifier — which is not valid for absoluteUrl
// since the resolved value must already be a full URL, not a URL fragment to inject.
const resolveSinglePlaceholder = (
  template: string,
  alert: Record<string, any>,
  { rejectRawModifier = false }: { rejectRawModifier?: boolean } = {}
): string | null => {
  const match = template.match(/^\{(labels|annotations|alert)\.([^}!]+)(!?)\}$/)
  if (!match) return null
  if (rejectRawModifier && match[3] === "!") return null
  const value = match[1] === "alert" ? alert?.[match[2]] : alert?.[match[1]]?.[match[2]]
  if (value == null) return null
  if (match[1] === "alert" && typeof value !== "string") return null
  return String(value)
}

const ABSOLUTE_URL_PLACEHOLDER = /^\{(labels|annotations|alert)\.[^}!]+(!?)\}$/

const AlertLinks = ({ alert, className }: any) => {
  const alertJumpOffLinks = useGlobalsAlertJumpOffLinks()

  useEffect(() => {
    const links = alertJumpOffLinks ?? []
    links.forEach((link: JumpOffLink) => {
      if (link.absoluteUrl && !ABSOLUTE_URL_PLACEHOLDER.test(link.absoluteUrl)) {
        console.warn(
          `[AlertLinks] absoluteUrl "${link.absoluteUrl}" (link: "${link.label}") is not a single {labels.xxx}, {annotations.xxx}, or {alert.xxx} placeholder and will be ignored.`
        )
      }
    })
  }, [alertJumpOffLinks])

  return (
    <Stack gap="3" className={className}>
      {(alertJumpOffLinks ?? []).map((link: JumpOffLink) => {
        let href: string | null = null

        // absoluteUrl wins when the resolved value is already a fully qualified http(s) URL.
        // The ! modifier is not valid here — absoluteUrl resolves to a full URL, not a fragment to inject.
        if (link.absoluteUrl) {
          const candidate = resolveSinglePlaceholder(link.absoluteUrl, alert, { rejectRawModifier: true })
          if (candidate && isValidHttpUrl(candidate)) {
            href = candidate
          }
        }

        if (!href) {
          // if url is itself a single placeholder resolving to a full URL, use it directly
          const candidate = resolveSinglePlaceholder(link.url, alert)
          if (candidate && isValidHttpUrl(candidate)) {
            href = candidate
          }
        }

        if (!href) {
          href = resolveJumpOffLinkUrl(link.url, alert)
        }

        if (!href) return null

        return (
          <a
            key={`${link.url}-${link.label}`}
            className="underline"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            {link.label}
          </a>
        )
      })}
    </Stack>
  )
}

export default AlertLinks
