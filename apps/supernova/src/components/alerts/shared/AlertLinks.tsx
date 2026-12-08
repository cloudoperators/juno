/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"

import { Stack } from "@cloudoperators/juno-ui-components"
import { useGlobalsAlertJumpOffLinks } from "../../StoreProvider"
import { resolveJumpOffLinkUrl } from "../../../lib/utils"
import type { JumpOffLink } from "../../../App"

const AlertLinks = ({ alert, className }: any) => {
  const alertJumpOffLinks = useGlobalsAlertJumpOffLinks()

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
      {alert?.labels?.playbook && (
        <a
          className="underline"
          href={
            alert.labels.playbook.startsWith("http")
              ? alert.labels.playbook
              : `https://operations.global.cloud.sap/${alert.labels.playbook}`
          }
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Playbook
        </a>
      )}
      {alert?.labels?.kibana && (
        <a
          className="underline"
          href={`https://logs.${alert?.labels?.region}.cloud.sap/${alert?.labels?.kibana}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Logs
        </a>
      )}
      {alert?.labels?.persesDashboard && alert?.labels?.region && (
        <a
          className="underline"
          href={`https://perses.${alert?.labels?.region}.cloud.sap/projects/${alert?.labels?.persesDashboard}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Perses
        </a>
      )}
      {alert?.labels?.persesGlobalDashboard && (
        <a
          className="underline"
          href={`https://perses.global.cloud.sap/projects/${alert?.labels?.persesGlobalDashboard}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Perses Global
        </a>
      )}
      {alert?.labels?.dashboard && (
        <a
          className="underline"
          href={`https://plutono.${alert?.labels?.region}.cloud.sap/d/${alert?.labels?.dashboard}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Plutono
        </a>
      )}
      {alert?.labels?.spc && (
        <a
          className="underline"
          href={`https://spc.ondemand.com/ticket_create/?${alert?.labels?.spc}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          SPC Ticket
        </a>
      )}
      {alert?.labels?.sentry && (
        <a
          className="underline"
          href={`https://sentry.${alert?.labels?.region}.cloud.sap/monsoon/${alert?.labels?.sentry}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Sentry
        </a>
      )}
      {alert?.labels?.cloudops && (
        <a
          className="underline"
          href={`https://dashboard.${alert?.labels?.region}.cloud.sap/ccadmin/cloud_admin/cloudops#/universal-search/${alert?.labels?.cloudops}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          CloudOps
        </a>
      )}
      {alert?.labels?.report && (
        <a
          className="underline"
          href={`https://dashboard.${alert?.labels?.region}.cloud.sap/${alert?.labels?.report}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          Report
        </a>
      )}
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
      {(alertJumpOffLinks ?? []).map((link: JumpOffLink, index: number) => {
        const resolvedUrl = resolveJumpOffLinkUrl(link.url, alert)
        if (!resolvedUrl) return null
        return (
          <a
            key={`${index}-${link.label}`}
            className="underline"
            href={resolvedUrl}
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
