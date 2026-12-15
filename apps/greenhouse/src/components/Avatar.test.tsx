/*
 * SPDX-FileCopyrightText: 2024 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { describe, test, expect, afterEach } from "vitest"
import Avatar from "./Avatar"

describe("Avatar", () => {
  afterEach(() => cleanup())

  test("renders an img when a url is provided", () => {
    render(<Avatar url="https://example.com/avatar.png" />)
    expect(screen.getByRole("img")).toBeInTheDocument()
    expect(screen.getByRole("img")).toHaveAttribute("src", "https://example.com/avatar.png")
  })

  test("renders nothing when no url and no fallback are provided", () => {
    const { container } = render(<Avatar />)
    expect(container.querySelector("img")).toBeNull()
  })

  test("renders the fallback when no url is provided", () => {
    render(<Avatar fallback={<span data-testid="fallback-icon" />} />)
    expect(screen.getByTestId("fallback-icon")).toBeInTheDocument()
    expect(screen.queryByRole("img")).toBeNull()
  })

  test("renders the fallback when the image errors (e.g. 404)", () => {
    render(<Avatar url="https://example.com/missing.png" fallback={<span data-testid="fallback-icon" />} />)

    const img = screen.getByRole("img")
    expect(img).toBeInTheDocument()

    fireEvent.error(img)

    expect(screen.queryByRole("img")).toBeNull()
    expect(screen.getByTestId("fallback-icon")).toBeInTheDocument()
  })

  test("retries the new url after a previous url errored", () => {
    const { rerender } = render(
      <Avatar url="https://example.com/missing.png" fallback={<span data-testid="fallback-icon" />} />
    )

    // first URL errors
    fireEvent.error(screen.getByRole("img"))
    expect(screen.getByTestId("fallback-icon")).toBeInTheDocument()

    // new URL is provided — img should be attempted again
    rerender(<Avatar url="https://example.com/avatar.png" fallback={<span data-testid="fallback-icon" />} />)
    expect(screen.getByRole("img")).toBeInTheDocument()
    expect(screen.queryByTestId("fallback-icon")).toBeNull()
  })

  test("renders the userName when provided", () => {
    render(<Avatar userName="Jane Doe" />)
    expect(screen.getByText("Jane Doe")).toBeInTheDocument()
  })

  test("uses the userName as the img alt text", () => {
    render(<Avatar url="https://example.com/avatar.png" userName="Jane Doe" />)
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Jane Doe")
  })

  test("falls back to default alt text when no userName is provided", () => {
    render(<Avatar url="https://example.com/avatar.png" />)
    expect(screen.getByRole("img")).toHaveAttribute("alt", "User avatar")
  })
})
