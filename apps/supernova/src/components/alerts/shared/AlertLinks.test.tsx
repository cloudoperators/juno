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

  describe("raw placeholder notation ({xxx!})", () => {
    it("injects {alert.generatorURL!} without encoding so a relative generatorURL becomes a valid link", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Prometheus",
          url: "https://prometheus.example.com{alert.generatorURL!}",
          absoluteUrl: "{alert.generatorURL}",
        },
      ])
      const alert = { generatorURL: "/graph?g0.expr=foo%3E0&g0.tab=1" }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Prometheus")).toHaveAttribute(
        "href",
        "https://prometheus.example.com/graph?g0.expr=foo%3E0&g0.tab=1"
      )
    })

    it("uses absoluteUrl directly when generatorURL is already a full https URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Prometheus",
          url: "https://prometheus.{labels.region}.example.com{alert.generatorURL!}",
          absoluteUrl: "{alert.generatorURL}",
        },
      ])
      const alert = { generatorURL: "https://prometheus.eu-de-1.example.com/graph?g0=x", labels: { region: "eu-de-1" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Prometheus")).toHaveAttribute(
        "href",
        "https://prometheus.eu-de-1.example.com/graph?g0=x"
      )
    })

    it("URL-encodes the value normally without the ! modifier", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Tool", url: "https://example.com/path?q={labels.query}" },
      ])
      const alert = { labels: { query: "a&b=c" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool")).toHaveAttribute("href", "https://example.com/path?q=a%26b%3Dc")
    })

    it("injects {labels.xxx!} raw without encoding", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Tool", url: "https://example.com/{labels.path!}" }])
      const alert = { labels: { path: "some/path?foo=bar" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Tool")).toHaveAttribute("href", "https://example.com/some/path?foo=bar")
    })

    it("does not render when raw placeholder value is missing", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Prometheus", url: "https://prometheus.example.com{alert.generatorURL!}" },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Prometheus")).not.toBeInTheDocument()
    })
  })

  describe("{alert.generatorURL} placeholder", () => {
    it("renders a link using the alert generatorURL when configured", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Prometheus", url: "{alert.generatorURL}" }])
      const alert = { generatorURL: "https://prometheus.example.com/graph?g0=..." }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Prometheus")).toHaveAttribute("href", "https://prometheus.example.com/graph?g0=...")
    })

    it("does not render when generatorURL is absent", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Prometheus", url: "{alert.generatorURL}" }])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Prometheus")).not.toBeInTheDocument()
    })

    it("can be combined with other placeholders", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Prometheus", url: "{alert.generatorURL}" },
        { label: "My Tool", url: "https://mytool.{labels.region}.example.com" },
      ])
      const alert = {
        generatorURL: "https://prometheus.example.com/graph",
        labels: { region: "eu-de-1" },
      }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Prometheus")).toHaveAttribute("href", "https://prometheus.example.com/graph")
      expect(screen.getByText("My Tool")).toHaveAttribute("href", "https://mytool.eu-de-1.example.com")
    })

    it("can be relabelled to any name", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Source", url: "{alert.generatorURL}" }])
      const alert = { generatorURL: "https://prometheus.example.com/graph" }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Source")).toBeInTheDocument()
      expect(screen.queryByText("Prometheus")).not.toBeInTheDocument()
    })
  })

  describe("{alert.xxx} root-level placeholders", () => {
    it("does not render when the root-level field is an object, not a string", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Bad", url: "{alert.status}" }])
      const alert = { status: { state: "active", inhibitedBy: [] } }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Bad")).not.toBeInTheDocument()
    })

    it("does not render when the root-level field is an array, not a string", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([{ label: "Bad", url: "{alert.receivers}" }])
      const alert = { receivers: [{ name: "slack" }] }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Bad")).not.toBeInTheDocument()
    })
  })

  describe("absoluteUrl", () => {
    it("uses the label value directly when it is a fully qualified https URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Perses",
          url: "https://perses.{labels.region}.example.com/{labels.persesDashboard}",
          absoluteUrl: "{labels.persesDashboard}",
        },
      ])
      const alert = { labels: { persesDashboard: "https://perses.example.com/dashboards/foo" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Perses")).toHaveAttribute("href", "https://perses.example.com/dashboards/foo")
    })

    it("falls back to the url template when the label value is a relative path", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Perses",
          url: "https://perses.{labels.region}.example.com/{labels.persesDashboard}",
          absoluteUrl: "{labels.persesDashboard}",
        },
      ])
      const alert = { labels: { region: "eu-de-1", persesDashboard: "dashboards/foo" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Perses")).toHaveAttribute("href", "https://perses.eu-de-1.example.com/dashboards%2Ffoo")
    })

    it("falls back to the url template when the label value is not a valid URL", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Perses",
          url: "https://perses.{labels.region}.example.com/{labels.persesDashboard}",
          absoluteUrl: "{labels.persesDashboard}",
        },
      ])
      const alert = { labels: { region: "eu-de-1", persesDashboard: "not-a-url" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Perses")).toHaveAttribute("href", "https://perses.eu-de-1.example.com/not-a-url")
    })

    it("does not render when absoluteUrl label is absent and url template is unresolvable", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Perses",
          url: "https://perses.{labels.region}.example.com/{labels.persesDashboard}",
          absoluteUrl: "{labels.persesDashboard}",
        },
      ])
      const alert = { labels: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Perses")).not.toBeInTheDocument()
    })

    it("does not use a non-https absoluteUrl value directly (security guard)", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Perses",
          url: "https://perses.{labels.region}.example.com/{labels.persesDashboard}",
          absoluteUrl: "{labels.persesDashboard}",
        },
      ])
      const alert = { labels: { region: "eu-de-1", persesDashboard: "javascript:alert(1)" } }
      render(<AlertLinks alert={alert} />)
      const link = screen.getByText("Perses")
      expect(link).not.toHaveAttribute("href", "javascript:alert(1)")
      expect(link).toHaveAttribute("href", "https://perses.eu-de-1.example.com/javascript%3Aalert(1)")
    })

    it("works for Playbook links configured with absoluteUrl", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Playbook",
          url: "https://playbooks.example.com/{labels.playbook}",
          absoluteUrl: "{labels.playbook}",
        },
      ])
      const alert = { labels: { playbook: "https://example.com/runbook" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Playbook")).toHaveAttribute("href", "https://example.com/runbook")
    })

    it("absoluteUrl with annotation placeholder resolves correctly", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        {
          label: "Dashboard",
          url: "https://dashboard.example.com/default",
          absoluteUrl: "{annotations.dashboardUrl}",
        },
      ])
      const alert = { labels: {}, annotations: { dashboardUrl: "https://custom.example.com/dashboard" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Dashboard")).toHaveAttribute("href", "https://custom.example.com/dashboard")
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

    it("renders a mailto: link when annotations are present", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Email Owner", url: "mailto:?subject={annotations.mail_subject}&body={annotations.mail_body}" },
      ])
      const alert = { labels: {}, annotations: { mail_subject: "Alert fired", mail_body: "Please check" } }
      render(<AlertLinks alert={alert} />)
      expect(screen.getByText("Email Owner")).toHaveAttribute(
        "href",
        "mailto:?subject=Alert%20fired&body=Please%20check"
      )
    })

    it("does not render a mailto: link when annotations are absent", () => {
      mockUseGlobalsAlertJumpOffLinks.mockReturnValue([
        { label: "Email Owner", url: "mailto:?subject={annotations.mail_subject}&body={annotations.mail_body}" },
      ])
      const alert = { labels: {}, annotations: {} }
      render(<AlertLinks alert={alert} />)
      expect(screen.queryByText("Email Owner")).not.toBeInTheDocument()
    })
  })
})
