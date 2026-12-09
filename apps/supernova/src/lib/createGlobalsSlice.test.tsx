/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react"
import { renderHook } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { StoreProvider, useGlobalsAlertJumpOffLinks } from "../components/StoreProvider"

describe("createGlobalsSlice", () => {
  describe("alertJumpOffLinks", () => {
    const renderWith = (options?: Record<string, any>) =>
      renderHook(() => useGlobalsAlertJumpOffLinks(), {
        wrapper: ({ children }: any) => <StoreProvider options={options}>{children}</StoreProvider>,
      })

    it("defaults to an empty array when not provided", () => {
      const { result } = renderWith({})
      expect(result.current).toEqual([])
    })

    it("defaults to an empty array when not an array", () => {
      const { result } = renderWith({ alertJumpOffLinks: "not-an-array" })
      expect(result.current).toEqual([])
    })

    it("keeps valid entries", () => {
      const links = [
        { label: "Tool A", url: "https://a.example.com" },
        { label: "Tool B", url: "https://b.example.com" },
      ]
      const { result } = renderWith({ alertJumpOffLinks: links })
      expect(result.current).toEqual(links)
    })

    it("filters out entries with a missing or non-string url or label", () => {
      const { result } = renderWith({
        alertJumpOffLinks: [
          { label: "Valid", url: "https://valid.example.com" },
          { label: "No url" },
          { label: "Null url", url: null },
          { url: "https://no-label.example.com" },
          { label: 123, url: "https://bad-label.example.com" },
          { label: "Bad url", url: 42 },
        ],
      })
      expect(result.current).toEqual([{ label: "Valid", url: "https://valid.example.com" }])
    })
  })
})
