/*
 * SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company and Juno contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react"
import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import AlertLinks from "./AlertLinks"
import type { JumpOffLink } from "../../../App"

const mockUseGlobalsAlertJumpOffLinks = vi.fn<() => JumpOffLink[]>(() => [])

vi.mock("../../StoreProvider", () => ({
  useGlobalsAlertJumpOffLinks: () => mockUseGlobalsAlertJumpOffLinks(),
}))

describe("AlertLinks", () => {
  beforeEach(() => {
    mockUseGlobalsAlertJumpOffLinks.mockReturnValue([])
  })

  describe("Perses regional dashboard link", () => {
    it("renders when both persesDashboard and region labels are present", () => {
      const alert = {
        labels: {
          persesDashboard: "observability/dashboards/blackbox-overview",
          region: "region-1",
        },
      }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Perses")
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute(
        "href",
        "https://perses.region-1.cloud.sap/projects/observability/dashboards/blackbox-overview"
      )
      expect(link).toHaveAttribute("target", "_blank")
      expect(link).toHaveAttribute("rel", "noopener noreferrer")
    })

    it("does not render when persesDashboard is present but region is missing", () => {
      const alert = {
        labels: {
          persesDashboard: "observability/dashboards/blackbox-overview",
        },
      }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Perses")).not.toBeInTheDocument()
    })

    it("does not render when region is present but persesDashboard is missing", () => {
      const alert = {
        labels: {
          region: "region-1",
        },
      }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Perses")).not.toBeInTheDocument()
    })
  })

  describe("Perses Global dashboard link", () => {
    it("renders when persesGlobalDashboard label is present", () => {
      const alert = {
        labels: {
          persesGlobalDashboard: "observability/dashboards/global-sci-logs",
        },
      }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Perses Global")
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute(
        "href",
        "https://perses.global.cloud.sap/projects/observability/dashboards/global-sci-logs"
      )
      expect(link).toHaveAttribute("target", "_blank")
      expect(link).toHaveAttribute("rel", "noopener noreferrer")
    })

    it("does not render when persesGlobalDashboard label is missing", () => {
      const alert = {
        labels: {},
      }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Perses Global")).not.toBeInTheDocument()
    })
  })

  describe("both Perses links together", () => {
    it("renders both links when both labels are present", () => {
      const alert = {
        labels: {
          persesDashboard: "compute/dashboards/nova-health",
          persesGlobalDashboard: "observability/dashboards/global-sci-logs",
          region: "region-1",
        },
      }
      render(<AlertLinks alert={alert} />)
      const regionalLink = screen.getByText("Perses")
      const globalLink = screen.getByText("Perses Global")
      expect(regionalLink).toBeInTheDocument()
      expect(regionalLink).toHaveAttribute(
        "href",
        "https://perses.region-1.cloud.sap/projects/compute/dashboards/nova-health"
      )
      expect(globalLink).toBeInTheDocument()
      expect(globalLink).toHaveAttribute(
        "href",
        "https://perses.global.cloud.sap/projects/observability/dashboards/global-sci-logs"
      )
    })
  })

  describe("alertJumpOffLinks (dynamic links)", () => {
    it("renders a jump-off link when all label placeholders are resolved", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "My Tool", url: "https://mytool.{labels.region}.example.com/path" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("My Tool")
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute("href", "https://mytool.eu-de-1.example.com/path")
      expect(link).toHaveAttribute("target", "_blank")
      expect(link).toHaveAttribute("rel", "noopener noreferrer")
    })

    it("renders a jump-off link with annotation placeholder resolved and URL-encoded", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Alert Ref", url: "https://tracker.example.com/search?q={annotations.summary}" },
      ])
      const alert = { labels: {}, annotations: { summary: "disk full" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Alert Ref")
      expect(link).toHaveAttribute("href", "https://tracker.example.com/search?q=disk%20full")
    })

    it("URL-encodes values containing reserved characters so they cannot break the URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tracker", url: "https://tracker.example.com/search?q={labels.service}" },
      ])
      const alert = { labels: { service: "a&b=c#d" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tracker")).toHaveAttribute("href", "https://tracker.example.com/search?q=a%26b%3Dc%23d")
    })

    it("treats $-sequences in the value as literal text, not replacement patterns", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Cost", url: "https://tracker.example.com/search?q={labels.cost}" },
      ])
      const alert = { labels: { cost: "$200" } }
      render(<AlertLinks alert={alert} />)
      // The value is encoded faithfully ($ -> %24); it must not be mangled by $-substitution
      // (a naive string replace would interpret sequences like $& / $` / $' in the value).
      expect(screen.getByText("Cost")).toHaveAttribute("href", "https://tracker.example.com/search?q=%24200")
    })

    it("substitutes every occurrence when a placeholder is repeated", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Dup", url: "https://{labels.region}.example.com/r/{labels.region}" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dup")).toHaveAttribute("href", "https://eu-de-1.example.com/r/eu-de-1")
    })

    it("does not render a jump-off link when a label placeholder has no value", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "My Tool", url: "https://mytool.{labels.region}.example.com" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("My Tool")).not.toBeInTheDocument()
    })

    it("renders multiple jump-off links", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tool A", url: "https://tool-a.{labels.region}.example.com" },
        { label: "Tool B", url: "https://tool-b.example.com/{labels.service}" },
      ])
      const alert = { labels: { region: "eu-de-1", service: "compute" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool A")).toHaveAttribute("href", "https://tool-a.eu-de-1.example.com")
      expect(screen.getByText("Tool B")).toHaveAttribute("href", "https://tool-b.example.com/compute")
    })

    it("renders only the links whose placeholders are fully resolved", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tool A", url: "https://tool-a.{labels.region}.example.com" },
        { label: "Tool B", url: "https://tool-b.{labels.missing}.example.com" },
      ])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool A")).toBeInTheDocument()
      expect(screen.queryByText("Tool B")).not.toBeInTheDocument()
    })

    it("renders a jump-off link with a static URL (no placeholders)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Static Link", url: "https://static.example.com" }])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Static Link")
      expect(link).toHaveAttribute("href", "https://static.example.com")
    })

    it("does not render a link with a javascript: scheme (XSS guard)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Evil", url: "javascript:alert(document.cookie)" }])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Evil")).not.toBeInTheDocument()
    })

    it("does not render a link with a data: scheme (XSS guard)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Evil", url: "data:text/html,<script>alert(1)</script>" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Evil")).not.toBeInTheDocument()
    })

    it("does not render a link whose resolved URL is not a valid absolute http(s) URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Relative", url: "/alerts/{labels.region}" }])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Relative")).not.toBeInTheDocument()
    })

    it("keeps a present-but-falsy value such as an empty string instead of dropping the link", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Empty", url: "https://example.com/search?q={labels.q}" },
      ])
      const alert = { labels: { q: "" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Empty")).toHaveAttribute("href", "https://example.com/search?q=")
    })

    it("renders no dynamic links when alertJumpOffLinks is empty", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([])
      const alert = { labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("My Tool")).not.toBeInTheDocument()
    })

    it("does not throw when the store selector returns undefined", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue(undefined as unknown as JumpOffLink[])
      const alert = { labels: { region: "eu-de-1" } }
      expect(() => render(<AlertLinks alert={alert} />)).not.toThrow()
    })
  })
})
