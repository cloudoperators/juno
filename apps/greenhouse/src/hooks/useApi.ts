/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo } from "react"
// @ts-ignore
import { createClient } from "@cloudoperators/juno-k8s-client"

import { useGlobalsApiEndpoint, useGlobalsAssetsHost } from "../components/StoreProvider"
import { createPluginConfig } from "../lib/plugin"
import { useAuth } from "../components/AuthProvider"
import { AppProps } from "../Shell"

// get plugin configs from k8s api
// @ts-ignore
const useApi = (appProps?: AppProps) => {
  const { data: authData } = useAuth()
  const apiEndpoint = useGlobalsApiEndpoint()
  const assetsHost = useGlobalsAssetsHost()

  const namespace = useMemo(() => {
    if (!authData?.raw?.groups) return null
    const orgString = authData?.raw?.groups.find((g: any) => g.indexOf("organization:") === 0)
    if (!orgString) return null
    return orgString.split(":")[1]
  }, [authData?.raw?.groups])

  const client = useMemo(() => {
    if (!apiEndpoint || !authData?.JWT) return null
    // @ts-ignore
    return createClient({ apiEndpoint, token: authData?.JWT })
  }, [apiEndpoint, authData?.JWT])

  const getPluginConfigs = useCallback(() => {
    if (!client || !namespace) return Promise.resolve({})

    return client
      .get(`/apis/greenhouse.sap/v1alpha1/namespaces/${namespace}/plugins`, {
        params: {
          labelSelector: "greenhouse.sap/ui-plugin=true",
        },
      })
      .then((configs: any) => {
        // create config map
        const config = {}
        configs.items.forEach((conf: any) => {
          const id = conf.metadata?.name
          const name = conf.status?.uiApplication?.name
          const displayName = conf.spec?.displayName
          const weight = conf.status?.weight
          const version = conf.status?.uiApplication?.version
          // Prefer an exposed-service URL (map keyed by URL); otherwise use the static uiApplication URL.
          const exposedServiceUrls = Object.keys(conf.status?.exposedServices ?? {})
          const url = exposedServiceUrls.length > 0 ? exposedServiceUrls[0] : conf.status?.uiApplication?.url

          const optionValues: Record<string, unknown> =
            conf.spec?.optionValues?.reduce((map: any, item: any) => {
              map[item.name] = item.value
              return map
            }, {}) ?? {}

          // Build shell-level initialFilters from appProps — no filter key is hardcoded here.
          // Static values come from appProps.initialFilters; auth-derived values from appProps.authFilters.
          // Plugin's own initialFilters (from optionValues) take precedence over shell-level ones.
          const shellInitialFilters: Record<string, string[]> = {
            ...(appProps?.initialFilters ?? {}),
          }
          if (appProps?.authFilters && authData?.parsed) {
            for (const [filterId, authField] of Object.entries(appProps.authFilters)) {
              if (authField === "supportGroups" && Array.isArray(authData.parsed.supportGroups)) {
                shellInitialFilters[filterId] = authData.parsed.supportGroups.map((g: unknown) => String(g))
              }
            }
          }
          const mergedInitialFilters =
            Object.keys(shellInitialFilters).length > 0 || optionValues.initialFilters
              ? { ...shellInitialFilters, ...(optionValues.initialFilters as Record<string, string[]> | undefined) }
              : undefined

          const pluginProps: Record<string, unknown> = {
            username: authData?.parsed?.fullName,
            ...(mergedInitialFilters ? { initialFilters: mergedInitialFilters } : {}),
          }

          const newConf = createPluginConfig({
            id,
            name,
            displayName,
            weight,
            version,
            url,
            props: {
              ...optionValues,
              ...pluginProps,
            },
          })
          // @ts-expect-error TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
          if (newConf) config[id] = newConf
        })
        return config
      })
  }, [client, assetsHost, namespace, appProps])

  return { client, getPluginConfigs }
}

export default useApi
