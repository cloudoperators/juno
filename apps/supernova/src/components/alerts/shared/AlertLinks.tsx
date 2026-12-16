/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"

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
// Returns null if the template is not exactly one placeholder or the value is missing.
const resolveSinglePlaceholder = (template: string, alert: Record<string, any>): string | null => {
  const match = template.match(/^\{(labels|annotations|alert)\.([^}!]+)!?\}$/)
  if (!match) return null
  const value = match[1] === "alert" ? alert?.[match[2]] : alert?.[match[1]]?.[match[2]]
  if (value == null) return null
  if (match[1] === "alert" && typeof value !== "string") return null
  return String(value)
}

const AlertLinks = ({ alert, className }: any) => {
  const alertJumpOffLinks = useGlobalsAlertJumpOffLinks()

  return (
    <Stack gap="3" className={className}>
      {(alertJumpOffLinks ?? []).map((link: JumpOffLink) => {
        let href: string | null = null

        // absoluteUrl wins when the resolved value is already a fully qualified http(s) URL
        if (link.absoluteUrl) {
          const candidate = resolveSinglePlaceholder(link.absoluteUrl, alert)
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
