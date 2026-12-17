/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { Link } from "@tanstack/react-router"
import {
  DataGrid,
  DataGridRow,
  DataGridHeadCell,
  DataGridCell,
  Pill,
  Stack,
  ContentHeading,
} from "@cloudoperators/juno-ui-components"
import { Plugin } from "../../types/k8sTypes"
import { SUPPORT_GROUP_LABEL, NO_VALUE_DEFAULT } from "../../constants"
import { ExternalLink } from "../../common/ExternalLink"

interface DetailsProps {
  plugin: Plugin
}

export const Details: React.FC<DetailsProps> = ({ plugin }) => {
  const exposedServices = plugin.status?.exposedServices || {}
  const exposedServicesEntries = Object.entries(exposedServices)
  const pluginPresetName = plugin.metadata?.ownerReferences?.find((ref) => ref.kind === "PluginPreset")?.name
  const clusterName = plugin.spec?.clusterName
  const exposedServicesLinks = exposedServicesEntries.map(([url, service], index) => (
    <span key={`${url}-${service.name}-${index}`}>
      {<ExternalLink url={url} label={service.name} />}
      {index < exposedServicesEntries.length - 1 && " "}
    </span>
  ))
  return (
    <Stack gap="4" direction="vertical">
      <ContentHeading>Details</ContentHeading>
      {/* Stack does not support responsive breakpoint variants, so a plain div is used here */}
      <div className="flex flex-col lg:flex-row gap-4">
        <DataGrid columns={2} minContentColumns={[0]} className="flex-1">
          <DataGridRow>
            <DataGridHeadCell nowrap>Name</DataGridHeadCell>
            <DataGridCell>{plugin.metadata?.name}</DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>PluginPreset</DataGridHeadCell>
            <DataGridCell>
              {pluginPresetName ? (
                <Link
                  to="/admin/plugin-presets/$pluginPresetName"
                  params={{ pluginPresetName }}
                  className="cursor-pointer self-start"
                >
                  {pluginPresetName}
                </Link>
              ) : (
                NO_VALUE_DEFAULT
              )}
            </DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>PluginDefinition</DataGridHeadCell>
            <DataGridCell>{plugin.spec?.pluginDefinitionRef?.name ?? NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>Helm Chart</DataGridHeadCell>
            <DataGridCell>{plugin.status?.helmChart?.name ?? NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>Helm Chart Version</DataGridHeadCell>
            <DataGridCell>{plugin.status?.helmChart?.version ?? NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>Release Name</DataGridHeadCell>
            <DataGridCell>{plugin.spec?.releaseName ?? NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
          <DataGridRow>
            <DataGridHeadCell nowrap>Owning Team</DataGridHeadCell>
            <DataGridCell>{plugin.metadata?.labels?.[SUPPORT_GROUP_LABEL] ?? NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
        </DataGrid>
        <DataGrid columns={2} minContentColumns={[0]} className="flex-1">
          <DataGridRow>
            <DataGridHeadCell nowrap>Cluster</DataGridHeadCell>
            <DataGridCell>
              {clusterName ? (
                <Link to="/admin/clusters/$clusterName" params={{ clusterName }} className="cursor-pointer self-start">
                  {clusterName}
                </Link>
              ) : (
                NO_VALUE_DEFAULT
              )}
            </DataGridCell>
          </DataGridRow>
          {plugin.metadata?.labels && Object.keys(plugin.metadata.labels).length > 0 && (
            <DataGridRow>
              <DataGridHeadCell nowrap>Labels</DataGridHeadCell>
              <DataGridCell>
                <Stack gap="2" wrap={true}>
                  {Object.entries(plugin.metadata.labels).map(([key, value]) => (
                    <Pill key={key} pillKey={key} pillValue={value} />
                  ))}
                </Stack>
              </DataGridCell>
            </DataGridRow>
          )}
          <DataGridRow>
            <DataGridHeadCell>Exposed Services</DataGridHeadCell>
            <DataGridCell>{exposedServicesLinks.length > 0 ? exposedServicesLinks : NO_VALUE_DEFAULT}</DataGridCell>
          </DataGridRow>
        </DataGrid>
      </div>
    </Stack>
  )
}
