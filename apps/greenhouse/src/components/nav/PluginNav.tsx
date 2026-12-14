/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react"
import { AnySchema, useMatches, useNavigate } from "@tanstack/react-router"
import GreenhouseLogo from "../../assets/greenhouse_logo.svg?react"
import SupernovaIcon from "../../assets/juno_supernova.svg?react"
import DoopIcon from "../../assets/juno_doop.svg?react"
import HeurekaIcon from "../../assets/juno_heureka.svg?react"

import { Icon, Stack, Button } from "@cloudoperators/juno-ui-components"
import { usePlugin } from "../../components/StoreProvider"
import Avatar from "../Avatar"

import { useAuth } from "../AuthProvider"

const AppIcon = ({ name }: any) => {
  switch (name) {
    case "supernova":
      return <SupernovaIcon />
    case "doop":
      return <DoopIcon />
    case "heureka":
      return <HeurekaIcon />
    case "admin":
    default:
      return <Icon icon="autoAwesomeMosaic" />
  }
}

const navStyles = `
bg-juno-grey-blue-11
py-4
`

const navItem = (active: any) => {
  return `
  px-2
  py-3
  w-full
  hover:text-theme-high

  ${
    active &&
    `
      bg-theme-global-bg  
      border-text-theme-light
      border-l-4
      text-white
      hover:text-white
    `
  }
`
}

const appNameStyles = `
text-xs
break-all
`

const PluginNav = () => {
  const visitedApps = useRef<Record<string, AnySchema>>({})
  const visitedAdminPath = useRef<string | undefined>(undefined)
  const appConfig = usePlugin().appConfig()
  const mngConfig = usePlugin().mngConfig()
  const navigate = useNavigate({ from: "/" })
  const matches = useMatches()
  const extensionIdMatch = matches.find((match) => match.routeId === "/$extensionId/$")?.params.extensionId
  const isAdminRoute = matches.some((match) => match.routeId.startsWith("/admin"))
  // If we're on /admin route, set activeApp to "admin", otherwise use extension ID
  const activeApp = isAdminRoute ? "admin" : extensionIdMatch
  const { data: authData, loggedIn, login, logout, avatarBaseUrl } = useAuth()
  const avatarUrl =
    authData?.parsed?.avatarUrl?.small ||
    (avatarBaseUrl ? `${avatarBaseUrl.replace(/\/$/, "")}/default?size=24` : undefined)

  const navigateToApp = (appId: string) => {
    // Save the current app's URL state to restore it later
    if (activeApp) {
      const lastMatch = matches[matches.length - 1]
      visitedApps.current[activeApp] = lastMatch.search
      // For admin, also save the exact sub-route path so we can restore it
      if (activeApp === "admin") {
        visitedAdminPath.current = lastMatch.pathname
      }
    }
    if (appId === "admin" && visitedAdminPath.current) {
      navigate({
        to: visitedAdminPath.current,
        search: visitedApps.current["admin"] ?? {},
      })
    } else {
      navigate({
        to: `/${appId}`,
        search: visitedApps.current[appId] ?? {},
      })
    }
  }

  return (
    <Stack direction="vertical" alignment="center" className={`greenhouse-nav ${navStyles}`}>
      <GreenhouseLogo className="mb-6" title="Greenhouse" />

      {appConfig.map((appConf: any, i: any) => (
        <Stack
          key={`apps-${i}`}
          direction="vertical"
          alignment="center"
          className={`greenhouse-nav-item ${navItem(activeApp === appConf.id)}`}
          role="button"
          // @ts-ignore
          tabIndex="0"
          onClick={() => navigateToApp(appConf.id)}
        >
          <AppIcon name={appConf.name} />
          <span className={appNameStyles}>{appConf.displayName}</span>
        </Stack>
      ))}

      <Stack
        direction="vertical"
        gap="3"
        alignment="center"
        className="mt-4 py-4 border-theme-background-lvl-1 border-y-2"
      >
        {/* Static Organization/Admin navigation item */}
        <Stack
          direction="vertical"
          gap="3"
          alignment="center"
          className={`greenhouse-nav-item ${navItem(activeApp === "admin")}`}
          role="button"
          onClick={() => navigateToApp("admin")}
        >
          <AppIcon name="admin" />
          <span className={appNameStyles}>Organization</span>
        </Stack>

        {mngConfig.map((appConf: any, i: any) => (
          <Stack
            direction="vertical"
            gap="3"
            alignment="center"
            key={`mng-apps-${i}`}
            className={`greenhouse-nav-item ${navItem(activeApp === appConf.id)}`}
            role="button"
            // @ts-ignore
            tabIndex="0"
            onClick={() => navigateToApp(appConf.id)}
          >
            <AppIcon name={appConf.name} />
            <span className={appNameStyles}>{appConf.displayName}</span>
          </Stack>
        ))}

        <Stack direction="vertical" alignment="center" gap="3">
          {loggedIn ? (
            <>
              <Avatar url={avatarUrl} />
              <Button variant="subdued" size="small" onClick={() => logout()}>
                Logout
              </Button>
            </>
          ) : (
            <Button size="small" onClick={() => login()}>
              Login
            </Button>
          )}
        </Stack>
      </Stack>
    </Stack>
  )
}

export default PluginNav
