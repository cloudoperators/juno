/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react"

import { Stack } from "@cloudoperators/juno-ui-components"

const avatarCss = `
h-8
w-8
bg-theme-background-lvl-2
rounded-full
object-cover
`

interface AvatarProps {
  userName?: string
  url?: string
  fallback?: React.ReactNode
}

const Avatar = ({ userName, url, fallback }: AvatarProps) => {
  const [imgError, setImgError] = useState(false)

  // Reset error state when the URL changes so a new URL is always attempted
  useEffect(() => {
    setImgError(false)
  }, [url])

  return (
    <Stack alignment="center">
      {url && !imgError ? (
        <img src={url} alt={userName ?? "User avatar"} className={avatarCss} onError={() => setImgError(true)} />
      ) : (
        (fallback ?? null)
      )}
      {userName && <span className="ml-2">{userName}</span>}
    </Stack>
  )
}

export default Avatar
