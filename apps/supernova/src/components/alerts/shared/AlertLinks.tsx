/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"

import { Stack } from "@cloudoperators/juno-ui-components"
import { useGlobalsAlertJumpOffLinks } from "../../StoreProvider"
import { resolveJumpOffLinkUrl } from "../../../lib/utils"
import type { JumpOffLink } from "../../../App"

// Label name that triggers direct-URL resolution for the playbook label.
//
// Playbook link resolution rules (isPlaybook = link.label matches this constant):
//
// config URL                                  labels.playbook            result
// ------------------------------------------  -------------------------  ------------------------------------------
// https://example.com/{labels.playbook}        https://full-url.com       https://full-url.com  (used directly)
// https://example.com/{labels.playbook}        some/relative              https://example.com/some%2Frelative
// https://example.com/{labels.playbook}        http.evil://something      https://example.com/http.evil%3A%2F%2Fsomething
// https://example.com/{labels.playbook}        (absent)                   not rendered
// https://my-wiki.example.com/all-runbooks     https://full-url.com       https://full-url.com  (label used directly)
// https://my-wiki.example.com/all-runbooks     (absent)                   not rendered
export const PLAYBOOK_LINK_LABEL = "Playbook"

const isValidHttpUrl = (url: string): boolean => {
  try {
    const { protocol } = new URL(url)
    return protocol === "https:" || protocol === "http:"
  } catch {
    return false
  }
}

const AlertLinks = ({ alert, className }: any) => {
  const alertJumpOffLinks = useGlobalsAlertJumpOffLinks()
  const playbookUrl = alert?.labels?.playbook
  const playbookLabelLower = PLAYBOOK_LINK_LABEL.toLowerCase()

  return (
    <Stack gap="3" className={className}>
      {alert?.generatorURL && (
        <a
          className="underline"
          href={alert?.generatorURL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Prometheus
        </a>
      )}
      {(alertJumpOffLinks ?? []).map((link: JumpOffLink) => {
        const isPlaybook = link.label.toLowerCase() === playbookLabelLower
        if (isPlaybook && !playbookUrl) return null
        const href = isPlaybook && isValidHttpUrl(playbookUrl) ? playbookUrl : resolveJumpOffLinkUrl(link.url, alert)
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
      {alert?.annotations?.mail_subject && (
        <a
          className="underline"
          href={`mailto:?subject=${encodeURIComponent(
            alert?.annotations?.mail_subject
          )}&body=${encodeURIComponent(alert?.annotations?.mail_body)}`}
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Email Owner
        </a>
      )}
    </Stack>
  )
}

export default AlertLinks
