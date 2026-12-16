/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createBrowserHistory, createHashHistory, createRouter, RouterProvider } from "@tanstack/react-router"
import { z } from "zod"
import { ErrorBoundary } from "react-error-boundary"
import { decodeV2, encodeV2, registerConsumer } from "@cloudoperators/juno-url-state-provider"
import { AppShellProvider, CodeBlock, Status } from "@cloudoperators/juno-ui-components"
import type { PluginProps } from "@cloudoperators/greenhouse-core"
import { MessagesProvider } from "@cloudoperators/juno-messages-provider"
import styles from "./styles.css?inline"
import { StoreProvider } from "./components/StoreProvider"
import { routeTree } from "./routeTree.gen"
import { convertAppStateToUrlState, extractSearchStringFromHashFragment, readLegacyUrlState } from "./lib/urlStateUtils"

export interface JumpOffLink {
  label: string
  url: string
  absoluteUrl?: string
}

export interface AppProps extends PluginProps {
  endpoint: string
  filterLabels: string[]
  initialFilters: Record<string, any>
  predefinedFilters: Record<string, any>
  silenceExcludedLabels: string[]
  silenceTemplates: any[]
  username: string
  enableHashedRouting?: boolean
  basePath?: string
  alertJumpOffLinks?: JumpOffLink[]
}

const AppShellTheme = z.enum(["theme-dark", "theme-light"])

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      // Add mutation defaults if needed
    },
  },
})

const preErrorClasses = `
    custom-error-pre
    border-theme-error
    border
    h-full
    w-full
    `

const fallbackRender = ({ error }: any) => {
  return (
    <div className="w-1/2">
      <CodeBlock className={preErrorClasses} copy={false}>
        {error?.message || error?.toString() || "An error occurred"}
      </CodeBlock>
    </div>
  )
}

const urlStateManager = registerConsumer("supernova")

// Build the router per mount (not a module-level singleton) so each mount resolves routes fresh.
const createAppRouter = (props: AppProps) =>
  createRouter({
    routeTree,
    defaultNotFoundComponent: () => <Status status="error" code={404} />,
    context: { appProps: props, queryClient },
    basepath: props.basePath || "/",
    history: props.enableHashedRouting ? createHashHistory() : createBrowserHistory(),
    stringifySearch: encodeV2,
    parseSearch: (searchString) => {
      // If the app is using hashed routing, we need to correctly extract the search string from the hash fragment
      const searchStringToDecode = !props.enableHashedRouting
        ? searchString
        : extractSearchStringFromHashFragment(searchString)

      // If the search string is empty, return an empty object
      if (!searchStringToDecode) return {}

      /**
       * To make new URL state compatible with the legacy URL state,
       * we need to extract the legacy URL state from the search string
       * and convert it to the new URL state format.
       */
      const searchParams = new URLSearchParams(searchStringToDecode)
      const legacyUrlState = searchParams.get("__s") // This is used to extract the search params from the hash fragment
      let newUrlState = {}
      if (legacyUrlState !== null) {
        newUrlState = convertAppStateToUrlState(readLegacyUrlState(urlStateManager.currentState()))
        searchParams.delete("__s") // Remove the old state from the search params
      }
      /**
       * We need to decode because calling .toString() on URLSearchParams
       * returns encoded string which escapes certain values like comma(,)
       * and the original intention is we use decoderV2 on the raw string
       * */
      const searchStringWithoutLegacyUrlState = decodeURIComponent(searchParams.toString())
      return { ...decodeV2(searchStringWithoutLegacyUrlState), ...newUrlState }
    },
  })

// Register the router type for type safety.
declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createAppRouter>
  }
}

function App(props: AppProps) {
  const [router] = useState(() => createAppRouter(props))

  return (
    <ErrorBoundary fallbackRender={fallbackRender}>
      <MessagesProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </MessagesProvider>
    </ErrorBoundary>
  )
}

const StyledApp = (props: any) => {
  const theme = AppShellTheme.safeParse(props.theme).success ? props.theme : "theme-dark"

  return (
    <AppShellProvider theme={theme}>
      {/* load appstyles inside the shadow dom */}
      <style>{styles.toString()}</style>
      <StoreProvider options={props}>
        <App {...props} />
      </StoreProvider>
    </AppShellProvider>
  )
}

export default StyledApp
