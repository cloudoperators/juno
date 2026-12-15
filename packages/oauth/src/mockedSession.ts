/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import type { SessionState, MockedSessionParams, MockedSessionInstance, IdTokenData } from "./types"
import { parseIdTokenData } from "./tokenHelpers"
import { decodeBase64Json, encodeBase64Json } from "./utils"

const DEFAULT_MOCKED_TOKEN: IdTokenData = {
  iss: "https://auth.mock",
  sub: "3ksXP1FQq7j9125Q6ayY",
  aud: "mock-dev-env",
  exp: Math.floor(Date.now() / 1000) + 8 * 3600,
  iat: Math.floor(Date.now() / 1000),
  nonce: "MOCK",
  email: "jane.doe@sap.com",
  email_verified: true,
  groups: ["organization:test-org", "test-team-1"],
  name: "I123456",
  preferred_username: "Jane Doe",
}

export const mockedAuthData = (tokenData?: string | IdTokenData, avatarBaseUrl?: string) => {
  let parsedTokenData: Partial<IdTokenData> = {}

  if (typeof tokenData === "string") {
    try {
      const decoded = decodeBase64Json(tokenData)
      if (!decoded || typeof decoded !== "object" || Array.isArray(decoded)) {
        throw new Error("Invalid mock token data")
      }
      parsedTokenData = decoded
    } catch (_) {
      console.warn("WARNING: (OAUTH MOCK) Could not parse token data")
      parsedTokenData = {}
    }
  } else if (tokenData && typeof tokenData === "object") {
    parsedTokenData = tokenData
  }

  const token: IdTokenData = {
    ...DEFAULT_MOCKED_TOKEN,
    exp: Math.floor(Date.now() / 1000) + 8 * 3600,
    iat: Math.floor(Date.now() / 1000),
    ...parsedTokenData,
  }
  return {
    JWT: encodeBase64Json(token),
    raw: token,
    refreshToken: "MOCK",
    parsed: parseIdTokenData(token, avatarBaseUrl),
  }
}

export default function mockedSession(params: MockedSessionParams): MockedSessionInstance {
  const { token, initialLogin, onUpdate, avatarBaseUrl, ...unknownProps } = params || {}

  if (typeof onUpdate !== "function") {
    throw new Error("(OAUTH MOCK) onUpdate should be a function")
  }

  if (Object.keys(unknownProps).length > 0) {
    console.warn(
      `WARNING: (OAUTH) unknown options: ${Object.keys(unknownProps).join(
        ","
      )}. Allowed options are token, initialLogin, onUpdate, avatarBaseUrl`
    )
  }

  let authData = mockedAuthData(token, avatarBaseUrl)
  let state: SessionState = { auth: null, error: null, loggedIn: false, isProcessing: false }

  const login = () => {
    state = { auth: authData, error: null, loggedIn: true, isProcessing: false }
    onUpdate(state)
  }

  const logout = () => {
    state = { auth: null, error: null, loggedIn: false, isProcessing: false }
    onUpdate(state)
  }

  const refresh = () => {
    if (!state.loggedIn) return
    authData = mockedAuthData(token, avatarBaseUrl)
    state = { auth: authData, error: null, loggedIn: true, isProcessing: false }
    onUpdate(state)
  }

  if (initialLogin) login()

  return {
    login,
    logout,
    refresh,
    currentState: () => state,
  }
}
