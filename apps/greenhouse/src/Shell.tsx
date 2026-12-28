/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { StrictMode, useEffect } from "react"
import { createBrowserHistory, createHashHistory, createRouter, RouterProvider } from "@tanstack/react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { decodeV2, encodeV2 } from "@cloudoperators/juno-url-state-provider"
import { AppShellProvider } from "@cloudoperators/juno-ui-components"
import { MessagesProvider } from "@cloudoperators/juno-messages-provider"
import { createClient } from "@cloudoperators/juno-k8s-client"
import Auth from "./components/Auth"
import styles from "./styles.css?inline"
import StoreProvider, { useGlobalsApiEndpoint } from "./components/StoreProvider"
import { AuthProvider, useAuth } from "./components/AuthProvider"
import { routeTree } from "./routeTree.gen"
import { getRouterBasePath } from "./utils/organizationResolver"
import { locationMemory } from "./lib/locationMemory"
import type { AuthContextValue, MockAuthValue } from "./types/auth"

// Create a new query client instance
const queryClient = new QueryClient()

// Create a new router instance
const router = createRouter({
  routeTree,
  context: {
    appProps: undefined!,
    apiClient: null,
    user: {
      organization: undefined!,
      supportGroups: [],
    },
  },
})

// Record every visited page so section entry points (e.g. admin tabs) can restore the last page.
locationMemory.install(router)

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

// Maps a filter key (chosen by the deployer) to an auth field whose values
// are resolved at runtime. Currently only "supportGroups" is supported.
export type AuthFilterSource = "supportGroups"

export type AppProps = {
  authClientId?: string
  authIssuerUrl?: string
  demoOrg?: string
  mockAuth?: MockAuthValue
  demoUserToken?: string
  currentHost?: string
  enableHashedRouting?: boolean
  basePath?: string
  avatarBaseUrl?: string
  // Static filter values applied as defaults on first visit to admin tabs
  // and forwarded to embedded plugins as initialFilters.
  // Key: the filter id used by the target app (e.g. "support_group" for supernova).
  initialFilters?: Record<string, string[]>
  // Auth-derived filter values: maps a filter id to an auth field resolved at runtime.
  // E.g. { support_group: "supportGroups" } applies the user's support groups as default
  // values for the "support_group" filter, without hardcoding the key in greenhouse.
  authFilters?: Record<string, AuthFilterSource>
}

const getUser = (auth: AuthContextValue) => ({
  organization: auth?.data?.raw?.groups?.find((g) => g.startsWith("organization:"))?.split(":")[1] ?? "",
  supportGroups: auth?.data?.parsed?.supportGroups ?? [],
})

function App(props: AppProps) {
  const auth = useAuth()
  const apiEndpoint = useGlobalsApiEndpoint()
  const token = auth?.data?.JWT
  // Create k8s client if apiEndpoint and token are available
  // @ts-expect-error - apiEndpoint type needs to be properly typed as string
  const apiClient = apiEndpoint && token ? createClient({ apiEndpoint, token }) : null
  const user = getUser(auth)

  // Drop remembered locations when the organization changes so a context switch
  // without a full reload does not restore pages from the previous organization.
  useEffect(() => {
    locationMemory.reset()
  }, [user.organization])

  /*
   * Dynamically change the type of history on the router
   * based on the enableHashedRouting prop. This ensures that
   * the correct history type is used when A Shell app does not
   * want the app to use browser history.
   */
  router.update({
    basepath: getRouterBasePath(auth?.data?.raw?.groups, props.basePath),
    context: { appProps: props, apiClient, user },
    stringifySearch: encodeV2,
    parseSearch: decodeV2,
    history: props.enableHashedRouting ? createHashHistory() : createBrowserHistory(),
  })
  return <RouterProvider router={router} />
}

const StyledShell = (props: AppProps) => {
  props = { ...props, currentHost: props.currentHost === "origin" ? window.location.origin : props.currentHost }

  return (
    <AppShellProvider>
      {/* load styles inside the shadow dom */}
      <style>{styles.toString()}</style>
      <AuthProvider options={props}>
        <Auth
          clientId={props?.authClientId}
          issuerUrl={props?.authIssuerUrl}
          demoOrg={props?.demoOrg}
          mock={props?.mockAuth}
          demoUserToken={props.demoUserToken}
        >
          <StoreProvider options={props}>
            <QueryClientProvider client={queryClient}>
              <MessagesProvider>
                <StrictMode>
                  <App {...props} />
                </StrictMode>
              </MessagesProvider>
            </QueryClientProvider>
          </StoreProvider>
        </Auth>
      </AuthProvider>
    </AppShellProvider>
  )
}

export default StyledShell
